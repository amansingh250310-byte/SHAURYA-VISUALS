
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { supabase } from "../../../lib/supabase";
import {
  ArrowLeft,
  Crown,
  Upload,
  Video,
  Trash2,
  ShieldCheck,
  FolderOpen,
  Film,
} from "lucide-react";

type Project = {
  id: string;
  title: string;
  category: string;
  description: string | null;
  media_url: string;
  media_type: string;
};

const categories = [
  { value: "reels-shorts", label: "Reels & Shorts Editing" },
  { value: "youtube", label: "YouTube Video Editing" },
  { value: "wedding-events", label: "Wedding & Events" },
  { value: "promotional", label: "Promotional Videos" },
  { value: "business-branding", label: "Business & Branding" },
  { value: "creative-editing", label: "Creative Editing" },
];

export default function PortfolioAdminPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [authorized, setAuthorized] = useState(false);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("reels-shorts");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const loadProjects = async () => {
    const { data, error } = await supabase
      .from("portfolio")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      setMessage("Projects load नहीं हुए: " + error.message);
      return;
    }

    setProjects((data || []) as Project[]);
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
      const { data } = await supabase.auth.getUser();

      if (!active) return;

      if (!data.user) {
        setMessage("पहले Admin Login करें।");
        setLoading(false);
        return;
      }

      const { data: profile, error } = await supabase
        .from("profiles")
        .select("role, approved")
        .eq("id", data.user.id)
        .maybeSingle();

      if (!active) return;

      if (
        error ||
        profile?.role !== "admin" ||
        profile?.approved !== true
      ) {
        setMessage("Access Denied! केवल Approved Admin प्रवेश कर सकता है।");
        setLoading(false);
        return;
      }

      setAuthorized(true);
      await loadProjects();

      if (active) setLoading(false);
    };

    checkAdmin();

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const uploadProject = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!file) {
      setMessage("कृपया MP4 Video चुनें।");
      return;
    }

    const isMp4 =
      file.type === "video/mp4" ||
      file.name.toLowerCase().endsWith(".mp4");

    if (!isMp4) {
      setMessage("केवल MP4 वीडियो अपलोड कर सकते हैं।");
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      setMessage("Video का Size 50 MB से कम होना चाहिए।");
      return;
    }

    setUploading(true);
    setMessage("");

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const filePath = `portfolio/${Date.now()}-${safeName}`;

    const { error: uploadError } = await supabase.storage
      .from("shaurya-assets")
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
        contentType: "video/mp4",
      });

    if (uploadError) {
      setMessage("Upload Error: " + uploadError.message);
      setUploading(false);
      return;
    }

    const { data: publicData } = supabase.storage
      .from("shaurya-assets")
      .getPublicUrl(filePath);

    const { error: insertError } = await supabase
      .from("portfolio")
      .insert({
        title: title.trim(),
        category,
        description: description.trim(),
        media_url: publicData.publicUrl,
        media_type: "video",
      });

    if (insertError) {
      await supabase.storage
        .from("shaurya-assets")
        .remove([filePath]);

      setMessage("Database Error: " + insertError.message);
      setUploading(false);
      return;
    }

    setTitle("");
    setCategory("reels-shorts");
    setDescription("");
    setFile(null);

    const fileInput = document.getElementById(
      "portfolio-file"
    ) as HTMLInputElement;

    if (fileInput) fileInput.value = "";

    setMessage("🎉 MP4 Video सफलतापूर्वक Upload हो गया!");

    await loadProjects();
    setUploading(false);
  };

  const deleteProject = async (project: Project) => {
    if (!confirm(`क्या "${project.title}" को Delete करना चाहते हैं?`)) {
      return;
    }

    const marker = "/storage/v1/object/public/shaurya-assets/";
    const filePath = project.media_url.split(marker)[1];

    if (filePath) {
      const { error: storageError } = await supabase.storage
        .from("shaurya-assets")
        .remove([decodeURIComponent(filePath)]);

      if (storageError) {
        alert("Storage Delete Error: " + storageError.message);
        return;
      }
    }

    const { error } = await supabase
      .from("portfolio")
      .delete()
      .eq("id", project.id);

    if (error) {
      alert("Project Delete Error: " + error.message);
      return;
    }

    setProjects((previous) =>
      previous.filter((item) => item.id !== project.id)
    );
  };

  const inputStyle = {
    width: "100%",
    padding: "14px",
    borderRadius: "11px",
    border: "1px solid #594a2c",
    background: "#111113",
    color: "#f8f4e9",
    boxSizing: "border-box" as const,
    marginTop: "8px",
    fontSize: "14px",
    outline: "none",
  };

  const labelStyle = {
    display: "block",
    color: "#e5d6ae",
    fontWeight: "600",
    fontSize: "14px",
  };

  const cardStyle = {
    background: "linear-gradient(145deg,#211d16,#111113)",
    border: "1px solid rgba(212,175,55,0.3)",
    borderRadius: "17px",
    padding: "17px",
    overflow: "hidden" as const,
  };

  if (loading) {
    return (
      <main
        style={{
          minHeight: "100vh",
          background: "#08090d",
          color: "#f3dfa5",
          display: "grid",
          placeItems: "center",
          fontSize: "16px",
        }}
      >
        Loading Portfolio Dashboard...
      </main>
    );
  }

  if (!authorized) {
    return (
      <main
        style={{
          minHeight: "100vh",
          background: "#08090d",
          color: "#f8f4e9",
          display: "grid",
          placeItems: "center",
          padding: "20px",
          textAlign: "center",
        }}
      >
        <div style={cardStyle}>
          <ShieldCheck
            size={45}
            color="#d4af37"
            style={{ margin: "0 auto" }}
          />
          <h1 style={{ color: "#f3dfa5" }}>Access Denied</h1>
          <p style={{ color: "#aaa39a" }}>{message}</p>
          <Link
            href="/login"
            style={{
              color: "#e5c76b",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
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
          "radial-gradient(ellipse at top,#292016 0%,#100e0c 38%,#08090d 100%)",
        color: "#f8f4e9",
        padding: "28px 16px 60px",
      }}
    >
      <div style={{ maxWidth: "1050px", margin: "auto" }}>
        <Link
          href="/admin"
          style={{
            color: "#e5c76b",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "14px",
            fontWeight: "600",
          }}
        >
          <ArrowLeft size={17} />
          Back to Admin Dashboard
        </Link>

        <div style={{ marginTop: "30px", marginBottom: "25px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "13px",
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                width: "54px",
                height: "54px",
                borderRadius: "15px",
                display: "grid",
                placeItems: "center",
                background: "linear-gradient(145deg,#f3dfa5,#b58a24)",
              }}
            >
              <Crown size={29} color="#17120a" />
            </div>

            <div>
              <h1
                style={{
                  fontSize: "clamp(25px,5vw,34px)",
                  margin: 0,
                  color: "#f3dfa5",
                }}
              >
                Portfolio Management
              </h1>
              <p style={{ color: "#aaa39a", margin: "7px 0 0" }}>
                SHAURYA VISUALS • Creative Studio
              </p>
            </div>
          </div>

          <p style={{ color: "#c3b9a5", marginTop: "18px" }}>
            अपनी छह Services के लिए MP4 Videos Upload और Manage करें।
          </p>
        </div>

        <form
          onSubmit={uploadProject}
          style={{
            ...cardStyle,
            padding: "23px",
            boxShadow: "0 15px 45px rgba(0,0,0,0.25)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "11px",
              marginBottom: "23px",
            }}
          >
            <Upload size={23} color="#d4af37" />
            <h2 style={{ color: "#f3dfa5", margin: 0 }}>
              Upload New Video
            </h2>
          </div>

          <label style={labelStyle}>
            Video Title *
            <input
              style={inputStyle}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Example: Cinematic Instagram Reel"
              required
              maxLength={120}
            />
          </label>

          <div style={{ height: "20px" }} />

          <label style={labelStyle}>
            Service Category *
            <select
              style={inputStyle}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              {categories.map((item) => (
                <option
                  key={item.value}
                  value={item.value}
                  style={{ background: "#111113", color: "white" }}
                >
                  {item.label}
                </option>
              ))}
            </select>
          </label>

          <div style={{ height: "20px" }} />

          <label style={labelStyle}>
            Video Description
            <textarea
              style={{ ...inputStyle, minHeight: "100px", resize: "vertical" }}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write about this video..."
              maxLength={1000}
            />
          </label>

          <div style={{ height: "20px" }} />

          <label style={labelStyle}>
            Select MP4 Video *
            <input
              id="portfolio-file"
              style={inputStyle}
              type="file"
              accept=".mp4,video/mp4"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              required
            />
          </label>

          <p
            style={{
              color: "#a9a093",
              fontSize: "12px",
              marginTop: "10px",
            }}
          >
            MP4 Format Only • Maximum Size: 50 MB
          </p>

          {file && (
            <p style={{ color: "#e5c76b", fontSize: "13px" }}>
              Selected: {file.name}
            </p>
          )}

          <button
            type="submit"
            disabled={uploading}
            style={{
              width: "100%",
              padding: "16px",
              marginTop: "12px",
              border: "1px solid #f3dfa5",
              borderRadius: "12px",
              background: uploading
                ? "#8c763c"
                : "linear-gradient(100deg,#b58a24,#f3dfa5,#c49b35)",
              color: "#17120a",
              fontWeight: "900",
              fontSize: "15px",
              letterSpacing: "0.7px",
              cursor: uploading ? "wait" : "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
            }}
          >
            <Upload size={19} />
            {uploading ? "UPLOADING..." : "UPLOAD MP4 VIDEO"}
          </button>

          {message && (
            <p
              style={{
                color:
                  message.includes("Error") ||
                  message.includes("नहीं") ||
                  message.includes("कृपया")
                    ? "#ff9b9b"
                    : "#e5c76b",
                marginTop: "18px",
                overflowWrap: "anywhere",
                fontSize: "14px",
              }}
            >
              {message}
            </p>
          )}
        </form>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
            marginTop: "42px",
            marginBottom: "18px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <FolderOpen size={23} color="#d4af37" />
            <h2 style={{ color: "#f3dfa5", margin: 0 }}>
              Uploaded Projects
            </h2>
          </div>

          <span
            style={{
              color: "#e5c76b",
              border: "1px solid rgba(212,175,55,0.4)",
              background: "rgba(212,175,55,0.08)",
              borderRadius: "30px",
              padding: "7px 14px",
              fontSize: "13px",
              fontWeight: "bold",
            }}
          >
            {projects.length} Projects
          </span>
        </div>

        {projects.length === 0 ? (
          <div
            style={{
              ...cardStyle,
              textAlign: "center",
              padding: "40px 20px",
            }}
          >
            <Film
              size={42}
              color="#b58a24"
              style={{ margin: "0 auto 12px" }}
            />
            <p style={{ color: "#aaa39a" }}>
              अभी कोई Video Upload नहीं हुआ है।
            </p>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
              gap: "18px",
              marginTop: "20px",
            }}
          >
            {projects.map((project) => (
              <article key={project.id} style={cardStyle}>
                {project.media_type === "video" ? (
                  <video
                    src={project.media_url}
                    controls
                    playsInline
                    preload="metadata"
                    style={{
                      width: "100%",
                      maxHeight: "230px",
                      borderRadius: "10px",
                      background: "#000",
                    }}
                  />
                ) : (
                  <img
                    src={project.media_url}
                    alt={project.title}
                    style={{
                      width: "100%",
                      height: "180px",
                      objectFit: "cover",
                      borderRadius: "10px",
                    }}
                  />
                )}

                <h3
                  style={{
                    color: "#f3dfa5",
                    fontSize: "18px",
                    margin: "15px 0 8px",
                  }}
                >
                  {project.title}
                </h3>

                <p
                  style={{
                    color: "#d4af37",
                    fontSize: "13px",
                    fontWeight: "600",
                  }}
                >
                  {categories.find(
                    (item) => item.value === project.category
                  )?.label || project.category}
                </p>

                {project.description && (
                  <p
                    style={{
                      color: "#aaa39a",
                      fontSize: "14px",
                      lineHeight: "1.6",
                    }}
                  >
                    {project.description}
                  </p>
                )}

                <button
                  onClick={() => deleteProject(project)}
                  style={{
                    width: "100%",
                    padding: "12px",
                    marginTop: "12px",
                    border: "1px solid rgba(248,113,113,0.4)",
                    borderRadius: "10px",
                    background: "rgba(127,29,29,0.15)",
                    color: "#ff9999",
                    fontWeight: "700",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                  }}
                >
                  <Trash2 size={17} />
                  Delete Project
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
