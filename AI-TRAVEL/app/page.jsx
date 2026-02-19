"use client";

import { useState, useEffect } from "react";
import {
  MapPin, Compass, Zap, Star, Navigation, Coffee, Sun, Moon,
  Map, Bookmark, Globe, ChevronRight, Sparkles, Route, X, Check,
  User, Heart, Utensils, Clock, TrendingUp, MessageSquare, ArrowRight,
  BarChart2, Layers, Shield, RefreshCw, Target, AlertCircle, ExternalLink,
} from "lucide-react";

// ─── API CALL ─────────────────────────────────────────────────────────────────

async function generateItinerary(city, vibe) {
  const response = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ city, vibe }),
  });
  if (!response.ok) throw new Error("Failed to generate itinerary");
  return await response.json();
}

// ─── CONSTANTS ────────────────────────────────────────────────────────────────

const DAY_COLORS = ["#F97316", "#0EA5E9", "#8B5CF6"];
const ACTIVITY_ICONS = [Coffee, Sun, Moon];

// ─── MAP MODAL (single activity) ─────────────────────────────────────────────

function MapModal({ place, onClose }) {
  const query = encodeURIComponent(`${place.title}, ${place.address}`);
  const embedUrl = `https://maps.google.com/maps?q=${query}&z=16&output=embed`;

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{ position: "fixed", inset: 0, zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}
    >
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)", animation: "fadeIn 0.2s ease" }} />
      <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 640, background: "#fff", borderRadius: "24px", overflow: "hidden", boxShadow: "0 32px 80px rgba(0,0,0,0.3)", animation: "popIn 0.3s cubic-bezier(0.16,1,0.3,1)" }}>

        {/* Header */}
        <div style={{ padding: "18px 20px 14px", display: "flex", alignItems: "flex-start", justifyContent: "space-between", borderBottom: "1px solid #F3F4F6" }}>
          <div style={{ display: "flex", gap: "12px", alignItems: "flex-start", flex: 1 }}>
            <div style={{ width: 40, height: 40, borderRadius: "12px", background: `${place.color}15`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <MapPin size={18} color={place.color} />
            </div>
            <div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 800, color: "#111827", margin: "0 0 3px" }}>{place.title}</h3>
              <p style={{ fontSize: "12px", color: "#9CA3AF", fontFamily: "'DM Sans', sans-serif", margin: 0 }}>{place.address}</p>
            </div>
          </div>
          <div style={{ display: "flex", gap: "8px", alignItems: "center", marginLeft: "12px", flexShrink: 0 }}>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${query}`}
              target="_blank" rel="noopener noreferrer"
              style={{ display: "flex", alignItems: "center", gap: "5px", background: place.color, color: "#fff", borderRadius: "10px", padding: "8px 14px", fontSize: "12px", fontWeight: 700, fontFamily: "'DM Sans', sans-serif", textDecoration: "none", whiteSpace: "nowrap" }}
            >
              <ExternalLink size={11} /> Open in Maps
            </a>
            <button onClick={onClose} style={{ width: 32, height: 32, borderRadius: "50%", background: "#F3F4F6", border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
              <X size={15} color="#6B7280" />
            </button>
          </div>
        </div>

        {/* Map */}
        <div style={{ width: "100%", height: 380, background: "#F1F5F9" }}>
          <iframe
            title={place.title}
            src={embedUrl}
            width="100%" height="100%"
            style={{ border: "none", display: "block" }}
            allowFullScreen loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Footer */}
        <div style={{ padding: "14px 20px", background: "#FAFAF8", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={{ fontSize: "11px", background: `${place.color}15`, color: place.color, padding: "3px 9px", borderRadius: "20px", fontWeight: 700, fontFamily: "'DM Sans', sans-serif" }}>{place.tag}</span>
            <span style={{ fontSize: "12px", color: "#9CA3AF", fontFamily: "'DM Sans', sans-serif" }}>{place.time} activity</span>
          </div>
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${query}`}
            target="_blank" rel="noopener noreferrer"
            style={{ display: "flex", alignItems: "center", gap: "5px", background: "#F3F4F6", color: "#374151", borderRadius: "10px", padding: "8px 14px", fontSize: "12px", fontWeight: 600, fontFamily: "'DM Sans', sans-serif", textDecoration: "none" }}
          >
            <Navigation size={11} /> Get Directions
          </a>
        </div>
      </div>
    </div>
  );
}

// ─── DAY MAP MODAL ────────────────────────────────────────────────────────────

function DayMapModal({ day, onClose }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = day.activities[activeIdx];
  const query = encodeURIComponent(`${active.title}, ${active.address}`);
  const embedUrl = `https://maps.google.com/maps?q=${query}&z=15&output=embed`;

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{ position: "fixed", inset: 0, zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}
    >
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)", animation: "fadeIn 0.2s ease" }} />
      <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 680, background: "#fff", borderRadius: "24px", overflow: "hidden", boxShadow: "0 32px 80px rgba(0,0,0,0.3)", animation: "popIn 0.3s cubic-bezier(0.16,1,0.3,1)" }}>

        {/* Header */}
        <div style={{ padding: "18px 20px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", background: `linear-gradient(135deg, ${day.color}12, ${day.color}05)`, borderBottom: `1px solid ${day.color}20` }}>
          <div>
            <div style={{ fontSize: "11px", fontWeight: 700, color: day.color, letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif", marginBottom: "3px" }}>Day {day.day} · Map View</div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 800, color: "#111827", margin: 0 }}>{day.theme}</h3>
          </div>
          <button onClick={onClose} style={{ width: 32, height: 32, borderRadius: "50%", background: "rgba(255,255,255,0.8)", border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <X size={15} color="#6B7280" />
          </button>
        </div>

        {/* Stop selector */}
        <div style={{ padding: "12px 20px", display: "flex", gap: "8px", borderBottom: "1px solid #F3F4F6", overflowX: "auto" }}>
          {day.activities.map((act, i) => {
            const Icon = ACTIVITY_ICONS[i];
            return (
              <button
                key={i} onClick={() => setActiveIdx(i)}
                style={{ display: "flex", alignItems: "center", gap: "7px", padding: "8px 14px", borderRadius: "20px", border: `1.5px solid ${activeIdx === i ? day.color : "#E5E7EB"}`, background: activeIdx === i ? `${day.color}12` : "#F9FAFB", cursor: "pointer", transition: "all 0.15s ease", whiteSpace: "nowrap", flexShrink: 0 }}
              >
                <Icon size={13} color={activeIdx === i ? day.color : "#9CA3AF"} />
                <span style={{ fontSize: "12px", fontWeight: 700, color: activeIdx === i ? day.color : "#6B7280", fontFamily: "'DM Sans', sans-serif" }}>{act.time}</span>
                <span style={{ fontSize: "12px", color: activeIdx === i ? day.color : "#9CA3AF", fontFamily: "'DM Sans', sans-serif" }}>· {act.title}</span>
              </button>
            );
          })}
        </div>

        {/* Map */}
        <div style={{ height: 340, background: "#F1F5F9" }}>
          <iframe
            key={activeIdx}
            title={active.title}
            src={embedUrl}
            width="100%" height="100%"
            style={{ border: "none", display: "block" }}
            allowFullScreen loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Footer */}
        <div style={{ padding: "14px 20px", background: "#FAFAF8", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: "14px", color: "#111827", fontFamily: "'DM Sans', sans-serif" }}>{active.title}</div>
            <div style={{ fontSize: "11px", color: "#9CA3AF", fontFamily: "'DM Sans', sans-serif" }}>{active.address}</div>
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <a href={`https://www.google.com/maps/dir/?api=1&destination=${query}`} target="_blank" rel="noopener noreferrer"
              style={{ display: "flex", alignItems: "center", gap: "5px", background: "#F3F4F6", color: "#374151", borderRadius: "10px", padding: "8px 14px", fontSize: "12px", fontWeight: 600, fontFamily: "'DM Sans', sans-serif", textDecoration: "none" }}>
              <Navigation size={11} /> Directions
            </a>
            <a href={`https://www.google.com/maps/search/?api=1&query=${query}`} target="_blank" rel="noopener noreferrer"
              style={{ display: "flex", alignItems: "center", gap: "5px", background: day.color, color: "#fff", borderRadius: "10px", padding: "8px 14px", fontSize: "12px", fontWeight: 700, fontFamily: "'DM Sans', sans-serif", textDecoration: "none" }}>
              <ExternalLink size={11} /> Open in Maps
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── ANIMATED CARD ────────────────────────────────────────────────────────────

function AnimatedCard({ children, delay = 0 }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return (
    <div style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transition: "opacity 0.55s ease, transform 0.55s ease" }}>
      {children}
    </div>
  );
}

function Tag({ label, color }) {
  return (
    <span style={{ fontSize: "10px", background: `${color}18`, color, padding: "2px 8px", borderRadius: "20px", fontWeight: 700, fontFamily: "'DM Sans', sans-serif", whiteSpace: "nowrap" }}>
      {label}
    </span>
  );
}

// ─── ACTIVITY CARD ────────────────────────────────────────────────────────────

function ActivityCard({ activity, dayColor, delay, onMapClick }) {
  const [hovered, setHovered] = useState(false);
  const iconIndex = ["Morning", "Afternoon", "Evening"].indexOf(activity.time);
  const Icon = ACTIVITY_ICONS[iconIndex] || Coffee;

  return (
    <AnimatedCard delay={delay}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{ background: hovered ? "#FAFAFA" : "#fff", border: `1px solid ${hovered ? dayColor : "#E5E7EB"}`, borderRadius: "14px", padding: "16px", cursor: "default", transition: "all 0.25s ease", position: "relative", overflow: "hidden", boxShadow: hovered ? `0 8px 24px ${dayColor}22` : "0 1px 4px rgba(0,0,0,0.06)" }}
      >
        <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
          <div style={{ width: 36, height: 36, borderRadius: "10px", background: `${dayColor}15`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Icon size={16} color={dayColor} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "4px" }}>
              <span style={{ fontSize: "11px", fontWeight: 600, color: "#9CA3AF", fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.05em", textTransform: "uppercase" }}>{activity.time}</span>
              <Tag label={activity.tag} color={dayColor} />
            </div>
            <div style={{ fontWeight: 700, fontSize: "14px", color: "#111827", fontFamily: "'Playfair Display', serif", marginBottom: "4px" }}>{activity.title}</div>
            <div style={{ fontSize: "12.5px", color: "#6B7280", lineHeight: 1.5, fontFamily: "'DM Sans', sans-serif", paddingBottom: hovered ? "26px" : "0", transition: "padding 0.2s ease" }}>{activity.desc}</div>
          </div>
        </div>
        <button
          onClick={onMapClick}
          style={{ position: "absolute", bottom: 10, right: 10, background: dayColor, color: "#fff", fontSize: "11px", fontWeight: 700, padding: "6px 12px", borderRadius: "20px", border: "none", display: "flex", alignItems: "center", gap: "5px", fontFamily: "'DM Sans', sans-serif", cursor: "pointer", transition: "all 0.2s ease", pointerEvents: hovered ? "all" : "none", opacity: hovered ? 1 : 0, transform: hovered ? "translateY(0)" : "translateY(6px)" }}
        >
          <MapPin size={10} /> View on Maps
        </button>
      </div>
    </AnimatedCard>
  );
}

// ─── DAY CARD ─────────────────────────────────────────────────────────────────

function DayCard({ day, index, onActivityMapClick, onDayMapClick }) {
  const baseDelay = index * 120;
  const color = DAY_COLORS[index] || "#F97316";

  return (
    <AnimatedCard delay={baseDelay}>
      <div style={{ background: "#fff", borderRadius: "20px", overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.07)", border: "1px solid #F3F4F6", height: "100%" }}>

        {/* Header */}
        <div style={{ padding: "20px 20px 16px", background: `linear-gradient(135deg, ${color}12, ${color}06)`, borderBottom: `1px solid ${color}25` }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
            <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", color, fontFamily: "'DM Sans', sans-serif", textTransform: "uppercase" }}>Day {day.day}</span>
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: `${color}20`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Bookmark size={12} color={color} />
            </div>
          </div>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 800, color: "#111827", lineHeight: 1.2 }}>{day.theme}</div>
        </div>

        {/* Activities */}
        <div style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
          {day.activities.map((activity, i) => (
            <ActivityCard
              key={i}
              activity={activity}
              dayColor={color}
              delay={baseDelay + 200 + i * 100}
              onMapClick={() => onActivityMapClick({ ...activity, color, dayIdx: index })}
            />
          ))}
        </div>

        {/* Map footer button */}
        <AnimatedCard delay={baseDelay + 600}>
          <div style={{ margin: "0 16px 16px" }}>
            <button
              onClick={() => onDayMapClick({ ...day, color })}
              onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 4px 16px ${color}30`; e.currentTarget.style.background = `linear-gradient(135deg, ${color}12, ${color}06)`; }}
              onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.background = "linear-gradient(135deg, #E8F4F8, #D1ECF1)"; }}
              style={{ width: "100%", height: 80, background: "linear-gradient(135deg, #E8F4F8, #D1ECF1)", borderRadius: "12px", border: `1px solid ${color}20`, display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", cursor: "pointer", transition: "all 0.2s ease" }}
            >
              <div style={{ width: 34, height: 34, borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.12)" }}>
                <Map size={15} color={color} />
              </div>
              <span style={{ fontSize: "13px", fontWeight: 700, color: "#374151", fontFamily: "'DM Sans', sans-serif" }}>View Day {day.day} on Map</span>
              <div style={{ width: 22, height: 22, borderRadius: "50%", background: `${color}15`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <ChevronRight size={12} color={color} />
              </div>
            </button>
          </div>
        </AnimatedCard>
      </div>
    </AnimatedCard>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

export default function TravelPlanner() {
  const [city, setCity] = useState("");
  const [vibe, setVibe] = useState("");
  const [itinerary, setItinerary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [pulse, setPulse] = useState(true);
  const [mapPlace, setMapPlace] = useState(null);
  const [dayMapData, setDayMapData] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => setPulse((p) => !p), 1200);
    return () => clearInterval(interval);
  }, []);

  const handleGenerate = async () => {
    const trimCity = city.trim();
    if (!trimCity) { setError("Please enter a destination city."); return; }
    setError("");
    setLoading(true);
    setItinerary(null);
    try {
      const data = await generateItinerary(trimCity, vibe.trim() || "hidden gems and local culture");
      setItinerary({ city: trimCity, vibe: vibe.trim(), ...data });
    } catch (e) {
      setError("Couldn't generate itinerary. Please check your API key and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setItinerary(null);
    setCity("");
    setVibe("");
    setError("");
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", minHeight: "100vh", background: "#FAFAF8", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=DM+Sans:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::placeholder { color: #9CA3AF; }
        input { outline: none; }
        a { transition: opacity 0.2s; }
        a:hover { opacity: 0.85; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes popIn { from { opacity: 0; transform: scale(0.94) translateY(20px); } to { opacity: 1; transform: scale(1) translateY(0); } }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes shimmer { 0% { background-position: -400px 0; } 100% { background-position: 400px 0; } }
      `}</style>

      {/* ── NAV ── */}
      <nav style={{ padding: "16px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(250,250,248,0.85)", backdropFilter: "blur(12px)", position: "sticky", top: 0, zIndex: 50, borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div style={{ width: 32, height: 32, borderRadius: "10px", background: "linear-gradient(135deg, #F97316, #FB923C)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Compass size={16} color="#fff" />
          </div>
          <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "18px", color: "#111827" }}>
            Wander<span style={{ color: "#F97316" }}>AI</span>
          </span>
        </div>
        <div style={{ display: "flex", gap: "24px" }}>
          {["Discover", "Saved Trips", "About"].map((link) => (
            <a key={link} href="#" style={{ fontSize: "13px", fontWeight: 500, color: "#6B7280", textDecoration: "none" }}>{link}</a>
          ))}
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{ textAlign: "center", padding: "80px 24px 60px", position: "relative" }}>
        <div style={{ position: "absolute", top: 40, left: "10%", width: 300, height: 300, background: "radial-gradient(circle, #F9731620 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: 80, right: "8%", width: 240, height: 240, background: "radial-gradient(circle, #0EA5E920 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />

        <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "#FFF7ED", border: "1px solid #FED7AA", borderRadius: "20px", padding: "6px 14px", marginBottom: "24px" }}>
          <Sparkles size={12} color="#F97316" />
          <span style={{ fontSize: "12px", fontWeight: 600, color: "#F97316" }}>Powered by AI · Any city, any vibe</span>
        </div>

        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 6vw, 72px)", fontWeight: 900, color: "#111827", lineHeight: 1.1, margin: "0 auto 16px", maxWidth: 800 }}>
          Your Next Adventure,<br />
          <span style={{ background: "linear-gradient(135deg, #F97316, #FB923C, #FDBA74)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Engineered by AI.
          </span>
        </h1>

        <p style={{ fontSize: "17px", color: "#6B7280", maxWidth: 480, margin: "0 auto 40px", lineHeight: 1.6 }}>
          Type any city in the world. Describe your vibe. Get a real, personalised itinerary in seconds.
        </p>

        {/* Search Bar */}
        <div style={{ maxWidth: 700, margin: "0 auto", background: "rgba(255,255,255,0.95)", backdropFilter: "blur(20px)", borderRadius: "20px", padding: "8px", boxShadow: "0 8px 40px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.06)", display: "flex", alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 160px", display: "flex", alignItems: "center", gap: "10px", padding: "12px 16px" }}>
            <MapPin size={16} color="#F97316" />
            <input
              type="text"
              placeholder="Where to? (Paris, Bali, NYC…)"
              value={city}
              onChange={(e) => { setCity(e.target.value); setError(""); }}
              onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
              style={{ border: "none", background: "transparent", fontSize: "15px", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, color: "#111827", width: "100%" }}
            />
          </div>
          <div style={{ width: "1px", height: "28px", background: "#E5E7EB", flexShrink: 0 }} />
          <div style={{ flex: "1 1 180px", display: "flex", alignItems: "center", gap: "10px", padding: "12px 16px" }}>
            <Star size={16} color="#F97316" />
            <input
              type="text"
              placeholder="What's the vibe? (street food, luxury…)"
              value={vibe}
              onChange={(e) => setVibe(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
              style={{ border: "none", background: "transparent", fontSize: "15px", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, color: "#111827", width: "100%" }}
            />
          </div>
          <button
            onClick={handleGenerate}
            disabled={loading}
            style={{ flexShrink: 0, background: itinerary ? "#10B981" : "linear-gradient(135deg, #F97316, #EA580C)", color: "#fff", border: "none", borderRadius: "14px", padding: "14px 24px", fontSize: "14px", fontWeight: 700, fontFamily: "'DM Sans', sans-serif", cursor: loading ? "wait" : "pointer", display: "flex", alignItems: "center", gap: "8px", transition: "all 0.3s ease", boxShadow: itinerary ? "none" : `0 0 0 ${pulse ? "6px" : "3px"} rgba(249,115,22,0.2)`, whiteSpace: "nowrap" }}
          >
            {loading
              ? <><div style={{ width: 14, height: 14, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />Planning…</>
              : itinerary
                ? <><Zap size={14} />Regenerate</>
                : <><Zap size={14} />Generate Itinerary</>}
          </button>
        </div>

        {/* Error */}
        {error && (
          <div style={{ marginTop: "12px", display: "inline-flex", alignItems: "center", gap: "6px", background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: "10px", padding: "8px 14px" }}>
            <AlertCircle size={13} color="#EF4444" />
            <span style={{ fontSize: "13px", color: "#EF4444", fontFamily: "'DM Sans', sans-serif", fontWeight: 500 }}>{error}</span>
          </div>
        )}

        {itinerary && !loading && (
          <button onClick={handleReset} style={{ marginTop: "12px", background: "none", border: "none", color: "#9CA3AF", fontSize: "12px", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", textDecoration: "underline", display: "block", margin: "12px auto 0" }}>
            ← Search a different city
          </button>
        )}
      </section>

      {/* ── LOADING SKELETON ── */}
      {loading && (
        <section style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px 80px" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <div style={{ width: 200, height: 16, background: "linear-gradient(90deg, #F3F4F6 25%, #E5E7EB 50%, #F3F4F6 75%)", backgroundSize: "400px 100%", animation: "shimmer 1.2s infinite", borderRadius: "8px", margin: "0 auto 12px" }} />
            <div style={{ width: 320, height: 28, background: "linear-gradient(90deg, #F3F4F6 25%, #E5E7EB 50%, #F3F4F6 75%)", backgroundSize: "400px 100%", animation: "shimmer 1.2s infinite", borderRadius: "8px", margin: "0 auto" }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{ background: "#fff", borderRadius: "20px", overflow: "hidden", border: "1px solid #F3F4F6" }}>
                <div style={{ height: 80, background: "linear-gradient(90deg, #F3F4F6 25%, #E5E7EB 50%, #F3F4F6 75%)", backgroundSize: "400px 100%", animation: "shimmer 1.2s infinite", marginBottom: "16px" }} />
                {[0, 1, 2].map((j) => (
                  <div key={j} style={{ margin: "0 16px 10px", height: 80, background: "linear-gradient(90deg, #F3F4F6 25%, #E5E7EB 50%, #F3F4F6 75%)", backgroundSize: "400px 100%", animation: "shimmer 1.2s infinite", borderRadius: "14px" }} />
                ))}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── ITINERARY ── */}
      {itinerary && !loading && (
        <section style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px 80px" }}>
          <AnimatedCard delay={0}>
            <div style={{ textAlign: "center", marginBottom: "40px" }}>
              <div style={{ fontSize: "13px", color: "#F97316", fontWeight: 700, marginBottom: "8px", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                📍 {itinerary.city}{itinerary.vibe ? ` · ${itinerary.vibe}` : ""}
              </div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "32px", fontWeight: 800, color: "#111827" }}>
                Your 3-Day AI Itinerary
              </h2>
              <p style={{ color: "#9CA3AF", fontSize: "13px", fontFamily: "'DM Sans', sans-serif", marginTop: "6px" }}>
                Hover any activity → click <strong style={{ color: "#374151" }}>View on Maps</strong> to open location
              </p>
            </div>
          </AnimatedCard>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px", alignItems: "start" }}>
            {itinerary.days.map((day, i) => (
              <DayCard
                key={i}
                day={day}
                index={i}
                onActivityMapClick={(place) => setMapPlace(place)}
                onDayMapClick={(day) => setDayMapData(day)}
              />
            ))}
          </div>
        </section>
      )}

      {/* ── FEATURES ── */}
      {!loading && (
        <section style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 24px 80px" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "36px", fontWeight: 800, color: "#111827", marginBottom: "8px" }}>Why WanderAI?</h2>
            <p style={{ color: "#6B7280", fontSize: "16px" }}>Built different. Planned smarter.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
            {[
              { icon: Sparkles, color: "#F97316", bg: "#FFF7ED", title: "AI Personalization", desc: "Every itinerary adapts to your travel style, dietary preferences, and pace. No two are ever the same." },
              { icon: Globe, color: "#0EA5E9", bg: "#F0F9FF", title: "Local Insights", desc: "Trained on real destinations worldwide — local blogs, forums, and travel data, not generic guides." },
              { icon: Route, color: "#8B5CF6", bg: "#F5F3FF", title: "Optimized Routes", desc: "Activities are sequenced to minimise travel time and maximise your experience. Walk less. See more." },
            ].map((feat, i) => {
              const Icon = feat.icon;
              return (
                <div
                  key={i}
                  style={{ background: "#fff", borderRadius: "20px", padding: "28px", border: "1px solid #F3F4F6", boxShadow: "0 2px 12px rgba(0,0,0,0.05)", transition: "all 0.25s ease", cursor: "default" }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 12px 32px ${feat.color}18`; e.currentTarget.style.background = feat.bg; e.currentTarget.style.borderColor = `${feat.color}30`; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.05)"; e.currentTarget.style.background = "#fff"; e.currentTarget.style.borderColor = "#F3F4F6"; }}
                >
                  <div style={{ width: 48, height: 48, borderRadius: "14px", background: feat.bg, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px", border: `1px solid ${feat.color}20` }}>
                    <Icon size={22} color={feat.color} />
                  </div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 700, color: "#111827", marginBottom: "8px" }}>{feat.title}</h3>
                  <p style={{ color: "#6B7280", fontSize: "14px", lineHeight: 1.6 }}>{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ── FOOTER ── */}
      <footer style={{ borderTop: "1px solid #F3F4F6", padding: "32px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "16px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div style={{ width: 28, height: 28, borderRadius: "8px", background: "linear-gradient(135deg, #F97316, #FB923C)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Compass size={13} color="#fff" />
          </div>
          <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "16px", color: "#111827" }}>
            Wander<span style={{ color: "#F97316" }}>AI</span>
          </span>
          <span style={{ color: "#D1D5DB", fontSize: "12px", marginLeft: "8px" }}>© 2025</span>
        </div>
        <div style={{ display: "flex", gap: "24px" }}>
          {["Discover", "Saved Trips", "About"].map((link) => (
            <a key={link} href="#" style={{ fontSize: "13px", fontWeight: 500, color: "#9CA3AF", textDecoration: "none" }}>{link}</a>
          ))}
        </div>
      </footer>

      {/* ── MAP MODALS ── */}
      {mapPlace && <MapModal place={mapPlace} onClose={() => setMapPlace(null)} />}
      {dayMapData && <DayMapModal day={dayMapData} onClose={() => setDayMapData(null)} />}
    </div>
  );
}
