
"use client";

import { useState, type FormEvent } from "react";
import { supabase } from "../../lib/supabase";
import {
  Crown,
  Search,
  ShieldCheck,
  Clock,
  CalendarDays,
  CheckCircle2,
  AlertCircle,
  Circle,
  MessageSquare,
  RefreshCw,
} from "lucide-react";

type OrderResult = {
  status: string;
  service_name: string;
  created_at: string;
  progress_stage: string | null;
  progress_message: string | null;
  progress_updated_at: string | null;
};

const progressStages = [
  "Order Received",
  "Editing Started",
  "Quality Checking",
  "Completed",
];

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState("");
  const [trackingCode, setTrackingCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [order, setOrder] = useState<OrderResult | null>(null);

  async function handleTrack(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setOrder(null);

    try {
      const { data, error: rpcError } = await supabase.rpc("track_order", {
        p_order_id: orderId.trim(),
        p_tracking_token: trackingCode.trim(),
      });

      if (rpcError) {
        console.error("Tracking error:", rpcError);
        setError("Tracking अभी उपलब्ध नहीं है। कृपया बाद में कोशिश करें।");
        return;
      }

      if (!data || data.length === 0) {
        setError("Order नहीं मिला। Order ID और Tracking Code जाँचें।");
        return;
      }

      setOrder(data[0] as OrderResult);
    } catch (err) {
      console.error(err);
      setError("कुछ गलत हुआ। कृपया दोबारा कोशिश करें।");
    } finally {
      setLoading(false);
    }
  }

  const currentStage = order?.progress_stage || "Order Received";
  const stageIndex = progressStages.indexOf(currentStage);

  const statusInfo: Record<string, { label: string; color: string }> = {
    pending: { label: "Pending", color: "#F0BD45" },
    accepted: { label: "Accepted", color: "#80B9F0" },
    processing: { label: "In Progress", color: "#C4A0F5" },
    "in progress": { label: "In Progress", color: "#C4A0F5" },
    completed: { label: "Completed", color: "#75D6A0" },
    rejected: { label: "Rejected", color: "#F28A82" },
    cancelled: { label: "Cancelled", color: "#F28A82" },
  };

  const status = order?.status?.toLowerCase();

  const currentStatus = status
    ? statusInfo[status] || {
        label: order?.status || "Unknown",
        color: "#D4AF37",
      }
    : null;

  const inputStyle = {
    width: "100%",
    padding: "14px 15px",
    borderRadius: "10px",
    border: "1px solid #514329",
    background: "#111116",
    color: "#F3DFA5",
    fontSize: "14px",
    marginTop: "8px",
    boxSizing: "border-box" as const,
    outline: "none",
  };

  const labelStyle = {
    display: "block",
    color: "#E8D5A0",
    fontSize: "14px",
    fontWeight: 600 as const,
    marginBottom: "20px",
  };

  const formatDate = (value: string | null | undefined) => {
    if (!value) return "Not available";

    return new Date(value).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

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
      <div style={{ maxWidth: "650px", margin: "auto" }}>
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
              fontSize: "clamp(30px,6vw,40px)",
              fontWeight: 800,
              margin: "12px 0 10px",
            }}
          >
            Track Your{" "}
            <span
              style={{
                background: "linear-gradient(90deg,#FFF1B8,#D4AF37)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Order
            </span>
          </h1>

          <p style={{ color: "#B5AA96", fontSize: "14px", lineHeight: 1.7 }}>
            Follow every stage of your creative project.
          </p>
        </div>

        {/* Main Card */}
        <div
          style={{
            padding: "clamp(20px,5vw,30px)",
            background:
              "linear-gradient(145deg,rgba(32,29,24,0.98),rgba(14,14,18,0.98))",
            border: "1px solid #715B2B",
            borderRadius: "20px",
            boxShadow: "0 15px 50px #00000070",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              borderBottom: "1px solid #514329",
              paddingBottom: "18px",
              marginBottom: "24px",
            }}
          >
            <Search size={24} color="#D4AF37" />
            <div>
              <h2 style={{ color: "#F3DFA5", fontSize: "19px", margin: 0 }}>
                Order Tracking
              </h2>
              <p style={{ color: "#938978", fontSize: "12px", marginTop: "5px" }}>
                Enter your order credentials
              </p>
            </div>
          </div>

          <form onSubmit={handleTrack}>
            <label style={labelStyle}>
              Order ID
              <input
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                required
                placeholder="Enter your Order ID"
                style={inputStyle}
              />
            </label>

            <label style={labelStyle}>
              Private Tracking Code
              <input
                value={trackingCode}
                onChange={(e) => setTrackingCode(e.target.value)}
                required
                placeholder="Enter your Tracking Code"
                style={inputStyle}
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: "16px",
                marginTop: "5px",
                border: "1px solid #F3DFA5",
                borderRadius: "11px",
                background: loading
                  ? "#806A36"
                  : "linear-gradient(90deg,#B8860B,#F3DFA5,#D4AF37)",
                color: "#17120A",
                fontWeight: 800,
                fontSize: "14px",
                letterSpacing: "1px",
                cursor: loading ? "wait" : "pointer",
                boxShadow: "0 5px 25px #D4AF3730",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "9px",
              }}
            >
              {loading ? (
                <RefreshCw size={17} />
              ) : (
                <Search size={17} />
              )}
              {loading ? "CHECKING ORDER..." : "TRACK MY ORDER"}
            </button>
          </form>

          {/* Error */}
          {error && (
            <div
              role="alert"
              style={{
                marginTop: "20px",
                padding: "14px",
                borderRadius: "10px",
                background: "#2A1714",
                border: "1px solid #713C32",
                color: "#F28A82",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                fontSize: "13px",
              }}
            >
              <AlertCircle size={19} />
              {error}
            </div>
          )}

          {/* Order Result */}
          {order && currentStatus && (
            <div
              style={{
                marginTop: "28px",
                padding: "20px",
                border: "1px solid #D4AF37",
                borderRadius: "15px",
                background: "linear-gradient(145deg,#29200F,#17140F)",
                boxShadow: "0 5px 25px #D4AF3715",
              }}
            >
              <div style={{ textAlign: "center", marginBottom: "23px" }}>
                <CheckCircle2
                  size={38}
                  color="#D4AF37"
                  style={{ margin: "0 auto 10px" }}
                />
                <h2 style={{ color: "#F3DFA5", fontSize: "22px", margin: 0 }}>
                  Order Found!
                </h2>
                <p style={{ color: "#B5AA96", fontSize: "12px", marginTop: "7px" }}>
                  Your order information is available.
                </p>
              </div>

              {/* Service */}
              <div
                style={{
                  padding: "15px",
                  background: "#0D0D10",
                  borderRadius: "10px",
                  marginBottom: "13px",
                }}
              >
                <p style={{ color: "#D4AF37", fontSize: "11px", fontWeight: "bold", letterSpacing: "1px" }}>
                  SERVICE
                </p>
                <p style={{ color: "#F3DFA5", marginTop: "8px", fontSize: "15px" }}>
                  {order.service_name}
                </p>
              </div>

              {/* Order Status */}
              <div
                style={{
                  padding: "15px",
                  background: "#0D0D10",
                  borderRadius: "10px",
                  marginBottom: "13px",
                }}
              >
                <p style={{ color: "#D4AF37", fontSize: "11px", fontWeight: "bold", letterSpacing: "1px" }}>
                  ORDER STATUS
                </p>

                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "10px" }}>
                  <span
                    style={{
                      width: "9px",
                      height: "9px",
                      borderRadius: "50%",
                      background: currentStatus.color,
                      boxShadow: `0 0 12px ${currentStatus.color}`,
                    }}
                  />
                  <p style={{ color: currentStatus.color, fontSize: "22px", fontWeight: "bold" }}>
                    {currentStatus.label}
                  </p>
                </div>
              </div>

              {/* Progress Timeline */}
              <div
                style={{
                  padding: "20px 16px",
                  background: "#0D0D10",
                  border: "1px solid #514329",
                  borderRadius: "12px",
                  marginBottom: "13px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "9px", marginBottom: "22px" }}>
                  <RefreshCw size={19} color="#D4AF37" />
                  <h3 style={{ color: "#F3DFA5", fontSize: "16px", margin: 0 }}>
                    Project Progress
                  </h3>
                </div>

                {progressStages.map((stage, index) => {
                  const done = stageIndex >= 0 && index <= stageIndex;
                  const active = index === stageIndex;

                  return (
                    <div
                      key={stage}
                      style={{
                        display: "flex",
                        gap: "14px",
                        minHeight: index === progressStages.length - 1 ? "35px" : "65px",
                      }}
                    >
                      <div
                        style={{
                          width: "25px",
                          flexShrink: 0,
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                        }}
                      >
                        {done ? (
                          <CheckCircle2
                            size={23}
                            color={active ? "#F3DFA5" : "#75D6A0"}
                          />
                        ) : (
                          <Circle size={23} color="#75694E" />
                        )}

                        {index !== progressStages.length - 1 && (
                          <div
                            style={{
                              width: "2px",
                              flex: 1,
                              minHeight: "35px",
                              background: done ? "#75D6A0" : "#514329",
                              marginTop: "5px",
                            }}
                          />
                        )}
                      </div>

                      <div style={{ paddingBottom: "20px" }}>
                        <p
                          style={{
                            color: active ? "#F3DFA5" : done ? "#75D6A0" : "#938978",
                            fontSize: "14px",
                            fontWeight: active ? 800 : 600,
                            margin: 0,
                          }}
                        >
                          {stage}
                          {active ? "  • CURRENT STAGE" : ""}
                        </p>

                        <p style={{ color: "#817968", fontSize: "11px", marginTop: "5px" }}>
                          {done
                            ? "Stage reached"
                            : "Waiting for this stage"}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Customer Message */}
              <div
                style={{
                  padding: "17px",
                  background: "#17140F",
                  border: "1px solid #715B2B",
                  borderRadius: "12px",
                  marginBottom: "13px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "9px", marginBottom: "10px" }}>
                  <MessageSquare size={19} color="#D4AF37" />
                  <h3 style={{ color: "#F3DFA5", fontSize: "14px", margin: 0 }}>
                    Message From Our Team
                  </h3>
                </div>

                <p style={{ color: "#D0C3A8", fontSize: "13px", lineHeight: 1.8, whiteSpace: "pre-wrap" }}>
                  {order.progress_message?.trim() ||
                    "No additional message from our team yet."}
                </p>
              </div>

              {/* Last Updated */}
              <div
                style={{
                  padding: "15px",
                  background: "#0D0D10",
                  borderRadius: "10px",
                  marginBottom: "13px",
                }}
              >
                <p style={{ color: "#D4AF37", fontSize: "11px", fontWeight: "bold", letterSpacing: "1px" }}>
                  LAST PROGRESS UPDATE
                </p>

                <p style={{ color: "#F3DFA5", marginTop: "9px", display: "flex", alignItems: "center", gap: "9px", fontSize: "13px" }}>
                  <Clock size={16} color="#D4AF37" />
                  {formatDate(order.progress_updated_at)}
                </p>
              </div>

              {/* Order Date */}
              <div
                style={{
                  padding: "15px",
                  background: "#0D0D10",
                  borderRadius: "10px",
                }}
              >
                <p style={{ color: "#D4AF37", fontSize: "11px", fontWeight: "bold", letterSpacing: "1px" }}>
                  ORDER DATE
                </p>

                <p style={{ color: "#F3DFA5", marginTop: "9px", display: "flex", alignItems: "center", gap: "9px", fontSize: "14px" }}>
                  <CalendarDays size={16} color="#D4AF37" />
                  {formatDate(order.created_at)}
                </p>
              </div>

              <p
                style={{
                  color: "#A99B80",
                  fontSize: "11px",
                  textAlign: "center",
                  marginTop: "18px",
                  lineHeight: 1.7,
                }}
              >
                <Clock size={13} style={{ display: "inline", verticalAlign: "middle" }} />{" "}
                Progress is updated by the SHAURYA VISUALS team.
              </p>
            </div>
          )}

          {/* Security Note */}
          <div
            style={{
              display: "flex",
              gap: "10px",
              alignItems: "flex-start",
              marginTop: "23px",
              padding: "13px",
              borderRadius: "10px",
              background: "#17140F",
              border: "1px solid #514329",
            }}
          >
            <ShieldCheck size={20} color="#D4AF37" />
            <p style={{ color: "#B5AA96", fontSize: "11px", lineHeight: 1.7 }}>
              Your order details are protected. Only the correct Order ID and
              Private Tracking Code can retrieve your order status.
            </p>
          </div>
        </div>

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
