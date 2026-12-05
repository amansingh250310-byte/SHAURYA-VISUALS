
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../lib/supabase";
import {
  Crown,
  LogOut,
  Video,
  Globe,
  IndianRupee,
  RefreshCw,
  Trash2,
  Save,
  ShieldCheck,
  ShoppingBag,
  ExternalLink,
  Clock,
  CheckCircle2,
} from "lucide-react";

type Order = {
  id: string;
  customer_name: string;
  email: string;
  phone: string;
  service_name: string;
  details: string;
  reference_url: string | null;
  budget: string | null;
  status: string | null;
  progress_stage: string | null;
  progress_message: string | null;
  progress_updated_at: string | null;
};

type ServicePrice = {
  service_key: string;
  service_name: string;
  one_video: string;
  seven_days: string;
  monthly: string;
  yearly: string;
  ten_video_package: string;
};

const priceFields = [
  { key: "one_video", label: "One Video" },
  { key: "seven_days", label: "7 Days" },
  { key: "monthly", label: "Monthly" },
  { key: "yearly", label: "Yearly" },
  { key: "ten_video_package", label: "10 Video Package" },
] as const;

const progressStages = [
  "Order Received",
  "Editing Started",
  "Quality Checking",
  "Completed",
];

const gold = "#D4AF37";
const champagne = "#F3DFA5";
const muted = "#B5AA96";

const cardStyle = {
  background: "linear-gradient(145deg,#201D18,#111116)",
  border: "1px solid #715B2B",
  borderRadius: "16px",
  padding: "20px",
};

export default function AdminPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [prices, setPrices] = useState<ServicePrice[]>([]);
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [error, setError] = useState("");
  const [savingKey, setSavingKey] = useState("");
  const [priceMessage, setPriceMessage] = useState("");
  const [progressSavingId, setProgressSavingId] = useState("");
  const [progressMessage, setProgressMessage] = useState("");

  const loadOrders = async () => {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setError("Orders load नहीं हुए: " + error.message);
      return;
    }

    setOrders((data || []) as Order[]);
    setError("");
  };

  const loadPrices = async () => {
    const { data, error } = await supabase
      .from("service_prices")
      .select(
        "service_key, service_name, one_video, seven_days, monthly, yearly, ten_video_package"
      )
      .order("service_key");

    if (error) {
      setPriceMessage("Price load Error: " + error.message);
      return;
    }

    setPrices((data || []) as ServicePrice[]);
  };

  useEffect(() => {
    let active = true;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT" && active) {
        setAuthorized(false);
        window.location.replace("/login");
      }
    });

    const checkAdmin = async () => {
      setLoading(true);
      setError("");

      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (!active) return;

      if (authError || !authData.user) {
        setError("पहले Admin Account से Login करें।");
        setLoading(false);
        return;
      }

      const { data: profile, error: profileError } =
        await supabase
          .from("profiles")
          .select("role, approved")
          .eq("id", authData.user.id)
          .maybeSingle();

      if (!active) return;

      if (
        profileError ||
        profile?.role !== "admin" ||
        profile?.approved !== true
      ) {
        setError("Access Denied! केवल Approved Admin प्रवेश कर सकता है।");
        setLoading(false);
        return;
      }

      setAuthorized(true);

      await Promise.all([loadOrders(), loadPrices()]);

      if (active) setLoading(false);
    };

    checkAdmin();

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const savePrice = async (price: ServicePrice) => {
    setSavingKey(price.service_key);
    setPriceMessage("");

    const { error } = await supabase
      .from("service_prices")
      .update({
        one_video: price.one_video,
        seven_days: price.seven_days,
        monthly: price.monthly,
        yearly: price.yearly,
        ten_video_package: price.ten_video_package,
        updated_at: new Date().toISOString(),
      })
      .eq("service_key", price.service_key);

    if (error) {
      setPriceMessage("Price Update Error: " + error.message);
    } else {
      setPriceMessage(
        "✓ " + price.service_name + " की कीमतें सफलतापूर्वक सेव हो गईं।"
      );
    }

    setSavingKey("");
  };

  const changePrice = (
    serviceKey: string,
    field: keyof ServicePrice,
    value: string
  ) => {
    setPrices((previous) =>
      previous.map((item) =>
        item.service_key === serviceKey
          ? { ...item, [field]: value }
          : item
      )
    );
  };

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase
      .from("orders")
      .update({ status })
      .eq("id", id);

    if (error) {
      alert("Status Update नहीं हुआ: " + error.message);
      return;
    }

    setOrders((previous) =>
      previous.map((order) =>
        order.id === id ? { ...order, status } : order
      )
    );
  };

  const changeProgress = (
    id: string,
    field: "progress_stage" | "progress_message",
    value: string
  ) => {
    setOrders((previous) =>
      previous.map((order) =>
        order.id === id
          ? { ...order, [field]: value }
          : order
      )
    );
  };

  const saveProgress = async (order: Order) => {
    setProgressSavingId(order.id);
    setProgressMessage("");

    const updatedAt = new Date().toISOString();

    const { error } = await supabase
      .from("orders")
      .update({
        progress_stage: order.progress_stage || "Order Received",
        progress_message: order.progress_message || "",
        progress_updated_at: updatedAt,
      })
      .eq("id", order.id);

    if (error) {
      setProgressMessage(
        "Progress Update Error: " + error.message
      );
      setProgressSavingId("");
      return;
    }

    setOrders((previous) =>
      previous.map((item) =>
        item.id === order.id
          ? { ...item, progress_updated_at: updatedAt }
          : item
      )
    );

    setProgressMessage(
      "✓ " + order.customer_name + " का Progress सफलतापूर्वक Update हो गया।"
    );

    setProgressSavingId("");
  };

  const deleteOrder = async (id: string) => {
    if (!confirm("क्या आप इस Order को Delete करना चाहते हैं?")) return;

    const { error } = await supabase
      .from("orders")
      .delete()
      .eq("id", id);

    if (error) {
      alert("Order Delete नहीं हुआ: " + error.message);
      return;
    }

    setOrders((previous) =>
      previous.filter((order) => order.id !== id)
    );
  };

  const logout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  const formatDate = (date: string | null) => {
    if (!date) return "Not Updated";

    return new Date(date).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    borderRadius: "9px",
    border: "1px solid #514329",
    background: "#111116",
    color: champagne,
    boxSizing: "border-box" as const,
    outline: "none",
  };

  const goldButton = {
    padding: "12px 17px",
    border: "1px solid #F3DFA5",
    borderRadius: "9px",
    background: "linear-gradient(90deg,#B8860B,#F3DFA5,#D4AF37)",
    color: "#17120A",
    fontWeight: "bold",
    cursor: "pointer",
  };

  const sectionTitle = {
    color: champagne,
    fontSize: "23px",
    marginBottom: "8px",
  };

  if (loading) {
    return (
      <main
        style={{
          minHeight: "100vh",
          background: "#08090D",
          color: champagne,
          display: "grid",
          placeItems: "center",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <Crown size={40} color={gold} />
          <p style={{ marginTop: "15px" }}>
            Admin Dashboard Loading...
          </p>
        </div>
      </main>
    );
  }

  if (!authorized) {
    return (
      <main
        style={{
          minHeight: "100vh",
          background:
            "radial-gradient(ellipse at top,#29200F,#08090D 70%)",
          color: champagne,
          display: "grid",
          placeItems: "center",
          padding: "20px",
          textAlign: "center",
        }}
      >
        <div style={{ ...cardStyle, maxWidth: "430px" }}>
          <ShieldCheck size={48} color={gold} />
          <h1 style={{ color: champagne, marginTop: "15px" }}>
            Access Denied
          </h1>
          <p style={{ color: muted }}>{error}</p>
          <Link href="/login" style={{ color: gold }}>
            Admin Login
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(ellipse at top,#29200F 0%,#100F12 38%,#08090D 75%)",
        color: "#F5F0E5",
        padding: "30px 16px",
      }}
    >
      <div style={{ maxWidth: "1150px", margin: "auto" }}>

        {/* HEADER */}
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "15px",
            paddingBottom: "23px",
            borderBottom: "1px solid #514329",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "55px",
                height: "55px",
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                background: "linear-gradient(145deg,#F3DFA5,#B8860B)",
              }}
            >
              <Crown size={28} color="#17120A" />
            </div>

            <div>
              <h1
                style={{
                  fontSize: "clamp(22px,4vw,30px)",
                  margin: 0,
                  color: champagne,
                  letterSpacing: "1px",
                }}
              >
                SHAURYA VISUALS
              </h1>
              <p style={{ color: gold, margin: "5px 0 0", fontSize: "13px" }}>
                Admin Dashboard
              </p>
            </div>
          </div>

          <button
            onClick={logout}
            style={{
              ...inputStyle,
              width: "auto",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              cursor: "pointer",
              color: "#F28A82",
              borderColor: "#713C32",
            }}
          >
            <LogOut size={17} />
            Logout
          </button>
        </header>

        {/* MANAGEMENT LINKS */}
        <section style={{ marginTop: "32px" }}>
          <h2 style={sectionTitle}>Website Management</h2>
          <p style={{ color: muted, fontSize: "13px", marginBottom: "18px" }}>
            Manage your website content and services.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
              gap: "15px",
            }}
          >
            <Link
              href="/admin/portfolio"
              style={{
                ...cardStyle,
                textDecoration: "none",
                color: champagne,
                display: "block",
              }}
            >
              <Video size={27} color={gold} />
              <h3 style={{ marginBottom: "7px" }}>Manage Videos</h3>
              <p style={{ color: muted, fontSize: "13px", margin: 0 }}>
                Upload and delete service videos
              </p>
            </Link>

            <a
              href="#prices"
              style={{
                ...cardStyle,
                textDecoration: "none",
                color: champagne,
                display: "block",
              }}
            >
              <IndianRupee size={27} color={gold} />
              <h3 style={{ marginBottom: "7px" }}>Manage Prices</h3>
              <p style={{ color: muted, fontSize: "13px", margin: 0 }}>
                Edit all six service price lists
              </p>
            </a>

            <a
              href="/"
              style={{
                ...cardStyle,
                textDecoration: "none",
                color: champagne,
                display: "block",
              }}
            >
              <Globe size={27} color={gold} />
              <h3 style={{ marginBottom: "7px" }}>View Website</h3>
              <p style={{ color: muted, fontSize: "13px", margin: 0 }}>
                Open public website
              </p>
            </a>
          </div>
        </section>

        {/* PRICE MANAGEMENT */}
        <section id="prices" style={{ marginTop: "45px" }}>
          <h2 style={sectionTitle}>Service Price Management</h2>
          <p style={{ color: muted, fontSize: "13px" }}>
            छहों Services की कीमतें यहाँ से बदल सकते हैं।
          </p>

          {prices.length === 0 ? (
            <p style={{ color: gold }}>
              कोई Price Record नहीं मिला। Database जाँचें।
            </p>
          ) : (
            <div
              style={{
                display: "grid",
                gap: "18px",
                marginTop: "20px",
              }}
            >
              {prices.map((price) => (
                <article
                  key={price.service_key}
                  style={{
                    ...cardStyle,
                    padding: "clamp(17px,4vw,23px)",
                  }}
                >
                  <h3
                    style={{
                      color: champagne,
                      marginTop: 0,
                      fontSize: "19px",
                    }}
                  >
                    {price.service_name}
                  </h3>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit,minmax(135px,1fr))",
                      gap: "13px",
                    }}
                  >
                    {priceFields.map((field) => (
                      <label
                        key={field.key}
                        style={{
                          display: "grid",
                          gap: "7px",
                          fontSize: "13px",
                          color: gold,
                        }}
                      >
                        {field.label}
                        <input
                          style={inputStyle}
                          value={price[field.key]}
                          onChange={(e) =>
                            changePrice(
                              price.service_key,
                              field.key,
                              e.target.value
                            )
                          }
                          maxLength={40}
                        />
                      </label>
                    ))}
                  </div>

                  <button
                    onClick={() => savePrice(price)}
                    disabled={savingKey === price.service_key}
                    style={{
                      ...goldButton,
                      width: "100%",
                      marginTop: "18px",
                      opacity: savingKey === price.service_key ? 0.6 : 1,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      gap: "9px",
                    }}
                  >
                    <Save size={17} />
                    {savingKey === price.service_key
                      ? "Saving..."
                      : "SAVE " + price.service_name.toUpperCase()}
                  </button>
                </article>
              ))}
            </div>
          )}

          {priceMessage && (
            <p
              role="status"
              style={{
                marginTop: "16px",
                color: priceMessage.includes("Error")
                  ? "#F28A82"
                  : "#75D6A0",
                overflowWrap: "anywhere",
                fontSize: "13px",
              }}
            >
              {priceMessage}
            </p>
          )}
        </section>

        {/* CUSTOMER ORDERS */}
        <section style={{ marginTop: "48px" }}>
          <h2 style={sectionTitle}>Customer Orders</h2>
          <p style={{ color: muted, fontSize: "13px" }}>
            View customer requests and manage order status.
          </p>

          <div style={{ ...cardStyle, marginTop: "18px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "15px",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "9px",
                    color: gold,
                  }}
                >
                  <ShoppingBag size={21} />
                  Total Orders
                </div>

                <strong
                  style={{
                    display: "block",
                    fontSize: "40px",
                    color: champagne,
                    marginTop: "8px",
                  }}
                >
                  {orders.length}
                </strong>
              </div>

              <button
                onClick={loadOrders}
                style={{
                  ...goldButton,
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <RefreshCw size={16} />
                Refresh Orders
              </button>
            </div>
          </div>

          {error && (
            <p style={{ color: "#F28A82", marginTop: "15px" }}>{error}</p>
          )}

          {orders.length === 0 ? (
            <div
              style={{
                ...cardStyle,
                marginTop: "18px",
                textAlign: "center",
                color: muted,
              }}
            >
              अभी कोई Order नहीं है।
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gap: "18px",
                marginTop: "18px",
              }}
            >
              {orders.map((order) => (
                <article
                  key={order.id}
                  style={{
                    ...cardStyle,
                    overflowWrap: "anywhere",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "10px",
                      marginBottom: "18px",
                    }}
                  >
                    <h3
                      style={{
                        color: champagne,
                        margin: 0,
                        fontSize: "19px",
                      }}
                    >
                      {order.customer_name}
                    </h3>

                    <span
                      style={{
                        padding: "6px 12px",
                        borderRadius: "20px",
                        border: "1px solid #715B2B",
                        background: "#17140F",
                        color: gold,
                        fontSize: "12px",
                      }}
                    >
                      {order.status || "Pending"}
                    </span>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gap: "11px",
                      color: "#E4DCCB",
                      fontSize: "14px",
                    }}
                  >
                    <p><b style={{ color: gold }}>Email:</b> {order.email}</p>
                    <p><b style={{ color: gold }}>Mobile:</b> {order.phone}</p>
                    <p><b style={{ color: gold }}>Service:</b> {order.service_name}</p>
                    <p style={{ lineHeight: 1.7 }}>
                      <b style={{ color: gold }}>Project Details:</b>
                      <br />
                      {order.details}
                    </p>
                    <p>
                      <b style={{ color: gold }}>Budget:</b>{" "}
                      {order.budget || "Not Provided"}
                    </p>

                    {order.reference_url && (
                      <p>
                        <b style={{ color: gold }}>Reference:</b>{" "}
                        <a
                          href={order.reference_url}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            color: champagne,
                            textDecoration: "underline",
                          }}
                        >
                          Open Reference <ExternalLink size={13} style={{ display: "inline" }} />
                        </a>
                      </p>
                    )}
                  </div>

                  {/* ORDER STATUS */}
                  <div
                    style={{
                      borderTop: "1px solid #514329",
                      marginTop: "20px",
                      paddingTop: "18px",
                    }}
                  >
                    <label
                      style={{
                        display: "grid",
                        gap: "9px",
                        maxWidth: "300px",
                        color: gold,
                        fontSize: "13px",
                      }}
                    >
                      Update Order Status
                      <select
                        value={order.status || "Pending"}
                        onChange={(e) =>
                          updateStatus(order.id, e.target.value)
                        }
                        style={inputStyle}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Accepted">Accepted</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </label>
                  </div>

                  {/* ADVANCED PROGRESS TRACKER */}
                  <div
                    style={{
                      marginTop: "23px",
                      padding: "18px",
                      borderRadius: "13px",
                      border: "1px solid rgba(212,175,55,0.45)",
                      background:
                        "linear-gradient(145deg,#17140F,#111116)",
                    }}
                  >
                    <h3
                      style={{
                        color: champagne,
                        marginTop: 0,
                        display: "flex",
                        alignItems: "center",
                        gap: "9px",
                        fontSize: "17px",
                      }}
                    >
                      <CheckCircle2 size={21} color={gold} />
                      Customer Progress Tracker
                    </h3>

                    <p
                      style={{
                        color: muted,
                        fontSize: "12px",
                        lineHeight: 1.6,
                      }}
                    >
                      यहाँ से ग्राहक को दिखाई देने वाली Editing Progress Update करें।
                    </p>

                    <label
                      style={{
                        display: "grid",
                        gap: "8px",
                        color: gold,
                        fontSize: "13px",
                        marginTop: "17px",
                      }}
                    >
                      Current Progress Stage

                      <select
                        value={order.progress_stage || "Order Received"}
                        onChange={(e) =>
                          changeProgress(
                            order.id,
                            "progress_stage",
                            e.target.value
                          )
                        }
                        style={inputStyle}
                      >
                        {progressStages.map((stage) => (
                          <option key={stage} value={stage}>
                            {stage}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label
                      style={{
                        display: "grid",
                        gap: "8px",
                        color: gold,
                        fontSize: "13px",
                        marginTop: "17px",
                      }}
                    >
                      Message for Customer

                      <textarea
                        value={order.progress_message || ""}
                        onChange={(e) =>
                          changeProgress(
                            order.id,
                            "progress_message",
                            e.target.value
                          )
                        }
                        placeholder="Example: Your video editing is going smoothly. We will update you soon."
                        maxLength={500}
                        rows={4}
                        style={{
                          ...inputStyle,
                          resize: "vertical",
                          lineHeight: 1.6,
                          fontFamily: "inherit",
                        }}
                      />

                      <span style={{ color: muted, fontSize: "11px" }}>
                        {(order.progress_message || "").length}/500 characters
                      </span>
                    </label>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "7px",
                        color: muted,
                        fontSize: "12px",
                        marginTop: "14px",
                      }}
                    >
                      <Clock size={15} color={gold} />
                      Last Updated: {formatDate(order.progress_updated_at)}
                    </div>

                    <button
                      onClick={() => saveProgress(order)}
                      disabled={progressSavingId === order.id}
                      style={{
                        ...goldButton,
                        width: "100%",
                        marginTop: "17px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "9px",
                        opacity:
                          progressSavingId === order.id ? 0.6 : 1,
                      }}
                    >
                      <Save size={17} />
                      {progressSavingId === order.id
                        ? "Saving Progress..."
                        : "SAVE CUSTOMER PROGRESS"}
                    </button>
                  </div>

                  <button
                    onClick={() => deleteOrder(order.id)}
                    style={{
                      ...inputStyle,
                      width: "auto",
                      marginTop: "18px",
                      padding: "11px 17px",
                      color: "#F28A82",
                      borderColor: "#713C32",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      cursor: "pointer",
                    }}
                  >
                    <Trash2 size={16} />
                    Delete Order
                  </button>
                </article>
              ))}
            </div>
          )}

          {progressMessage && (
            <p
              role="status"
              style={{
                marginTop: "18px",
                color: progressMessage.includes("Error")
                  ? "#F28A82"
                  : "#75D6A0",
                fontSize: "13px",
                overflowWrap: "anywhere",
              }}
            >
              {progressMessage}
            </p>
          )}
        </section>

        {/* FOOTER */}
        <footer
          style={{
            textAlign: "center",
            borderTop: "1px solid #514329",
            marginTop: "45px",
            paddingTop: "23px",
          }}
        >
          <Crown size={22} color={gold} style={{ margin: "0 auto 8px" }} />
          <p
            style={{
              color: gold,
              fontSize: "12px",
              letterSpacing: "3px",
              margin: 0,
            }}
          >
            SHAURYA VISUALS
          </p>
          <p style={{ color: "#77716A", fontSize: "11px" }}>
            Admin Control Panel © {new Date().getFullYear()}
          </p>
        </footer>
      </div>
    </main>
  );
}
