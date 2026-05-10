import React, { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { authAPI, subscriptionAPI, testsAPI } from "../utils/api";
import { useAuth } from "../context/AuthContext";

/* ─── Constants ─────────────────────────────────────────────────── */
const ALL_TEST_TYPES = [
  "performance",
  "security",
  "accessibility",
  "scalability",
  "reliability",
  "stability",
  "efficiency",
  "usability",
];
const TIER_LIMITS = { free: 5, starter: 20, pro: 50, enterprise: Infinity };
const TIER_LABELS = {
  free: "Free",
  starter: "Starter",
  pro: "Pro",
  enterprise: "Enterprise",
};
const DOMAIN_GRADS = [
  "linear-gradient(135deg,#3B82F6,#2563EB)",
  "linear-gradient(135deg,#A855F7,#9333EA)",
  "linear-gradient(135deg,#22C55E,#16A34A)",
  "linear-gradient(135deg,#F97316,#EA580C)",
  "linear-gradient(135deg,#EC4899,#DB2777)",
  "linear-gradient(135deg,#14B8A6,#0D9488)",
];
const NAV_MAIN = [
  {
    id: "overview",
    label: "Overview",
    d: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
  },
  {
    id: "tests",
    label: "All Tests",
    d: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
  },
  {
    id: "reports",
    label: "Reports",
    d: "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
  },
  {
    id: "scheduled",
    label: "Scheduled",
    d: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  },
];
const NAV_SETTINGS = [
  { id: "api", label: "API Keys", d: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" },
  {
    id: "billing",
    label: "Billing",
    d: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z",
  },
];

/* ─── Helpers ───────────────────────────────────────────────────── */
const getDomain = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};
const getInitial = (url) => (getDomain(url)[0] || "T").toUpperCase();
const getDomainGrad = (url) => {
  let h = 0;
  for (let i = 0; i < url.length; i++) h = url.charCodeAt(i) + ((h << 5) - h);
  return DOMAIN_GRADS[Math.abs(h) % DOMAIN_GRADS.length];
};
const timeAgo = (iso) => {
  const m = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  return `${d}d ago`;
};
const scoreColor = (s) =>
  s >= 80 ? "#22C55E" : s >= 60 ? "#EAB308" : "#EF4444";
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const parseConfig = (s) => {
  try {
    return JSON.parse(s);
  } catch {
    return {};
  }
};
const parseSummary = (r) => r?._summary || null;

const normalizeTest = (test) => ({
  ...test,
  id: test.id ?? test.test_id,
  created_at: test.created_at ?? new Date().toISOString(),
  progress: test.progress ?? 0,
  score: test.score ?? null,
  status: test.status || "pending",
});

/* ─── Spinner ───────────────────────────────────────────────────── */
const Spin = ({ size = 20, color = "#6366F1" }) => (
  <svg
    style={{
      width: size,
      height: size,
      animation: "db-spin 1s linear infinite",
      flexShrink: 0,
    }}
    fill="none"
    viewBox="0 0 24 24"
  >
    <circle
      style={{ opacity: 0.25 }}
      cx="12"
      cy="12"
      r="10"
      stroke={color}
      strokeWidth="4"
    />
    <path
      style={{ opacity: 0.75 }}
      fill={color}
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    />
  </svg>
);

/* ─── Status Badge ──────────────────────────────────────────────── */
const STATUS_MAP = {
  completed: { bg: "#DCFCE7", c: "#166534", label: "Completed" },
  running: { bg: "#DBEAFE", c: "#1E40AF", label: "Running", spin: true },
  pending: { bg: "#F3F4F6", c: "#6B7280", label: "Pending" },
  failed: { bg: "#FEE2E2", c: "#991B1B", label: "Failed" },
  cancelled: { bg: "#F3F4F6", c: "#6B7280", label: "Cancelled" },
};
function StatusBadge({ status }) {
  const s = STATUS_MAP[status] || STATUS_MAP.pending;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: "2px 10px",
        borderRadius: 9999,
        fontSize: 12,
        fontWeight: 500,
        backgroundColor: s.bg,
        color: s.c,
      }}
    >
      {s.spin && <Spin size={12} color={s.c} />}
      {s.label}
    </span>
  );
}

/* ─── Nav Item ──────────────────────────────────────────────────── */
function NavItem({ item, active, onClick, darkMode }) {
  return (
    <a
      href={`#${item.id}`}
      onClick={(e) => {
        e.preventDefault();
        onClick(item.id);
      }}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "10px 12px",
        borderRadius: 8,
        textDecoration: "none",
        fontSize: 14,
        fontWeight: 500,
        backgroundColor: active ? (darkMode ? "#1E3A8A" : "#EEF2FF") : "transparent",
        color: active ? (darkMode ? "#DBEAFE" : "#4338CA") : (darkMode ? "#D1D5DB" : "#374151"),
        transition: "background-color .15s",
      }}
    >
      <svg
        style={{ width: 20, height: 20, flexShrink: 0 }}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d={item.d}
        />
      </svg>
      {item.label}
    </a>
  );
}

/* ─── New Test Modal ────────────────────────────────────────────── */
function NewTestModal({ token, onClose, onCreated,darkMode }) {
  const [url, setUrl] = useState("");
  const [types, setTypes] = useState(["accessibility"]);
  const [wcag, setWcag] = useState("wcag21aa");
  const [maxUrls, setMaxUrls] = useState(10);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");

  const toggleType = (t) =>
    setTypes((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!url.trim()) {
      setError("Please enter a URL.");
      return;
    }
    if (!types.length) {
      setError("Select at least one test type.");
      return;
    }
    setCreating(true);
    setError("");
    try {
      const test = await testsAPI.create(token, url.trim(), types, {
        wcag_level: wcag,
        max_urls: maxUrls,
      });
      onCreated(test);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setCreating(false);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,.45)",
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        style={{
          backgroundColor: darkMode ? "#1F2937" : "#fff",
          borderRadius: 16,
          padding: 32,
          width: "100%",
          maxWidth: 560,
          boxShadow: "0 20px 60px rgba(0,0,0,.18)",
          maxHeight: "90vh",
          overflowY: "auto",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 24,
          }}
        >
          <div>
            <h2
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: darkMode ? "#F9FAFB" : "#111827",
                margin: 0,
              }}
            >
              Create New Test
            </h2>
            <p style={{ fontSize: 13, color: darkMode ? "#F9FAFB" : "#111827", margin: "4px 0 0" }}>
              Enter a URL and configure the AI agents to run
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              border: "none",
              background: "#F3F4F6",
              cursor: "pointer",
              fontSize: 20,
              color: "#6B7280",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* URL */}
          <div style={{ marginBottom: 18 }}>
            <label
              style={{
                display: "block",
                fontSize: 13,
                fontWeight: 600,
                color: darkMode ? "#D1D5DB" : "#374151",
                marginBottom: 6,
              }}
            >
              Website URL <span style={{ color: darkMode ? "#D1D5DB" : "#374151", }}>*</span>
            </label>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              required
              style={{
                width: "100%",
                padding: "10px 14px",
                borderRadius: 8,
                fontSize: 14,
                border: darkMode
                  ? "1.5px solid #374151"
                  : "1.5px solid #E5E7EB",

                outline: "none",

                backgroundColor: darkMode ? "#111827" : "#fff",

                color: darkMode ? "#F9FAFB" : "#111827",
                boxSizing: "border-box",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#6366F1")}
              onBlur={(e) => (e.target.style.borderColor = "#E5E7EB")}
            />
          </div>

          {/* Test types */}
          <div style={{ marginBottom: 18 }}>
            <label
              style={{
                display: "block",
                fontSize: 13,
                fontWeight: 600,
                color: darkMode ? "#D1D5DB" : "#374151",
                marginBottom: 8,
              }}
            >
              Test Types{" "}
              <span style={{ fontSize: 12, fontWeight: 400, color: "#9CA3AF" }}>
                (one or more)
              </span>
            </label>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
                gap: 8,
              }}
            >
              {ALL_TEST_TYPES.map((t) => {
                const sel = types.includes(t);
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => toggleType(t)}
                    style={{
                      padding: "8px 4px",
                      borderRadius: 8,
                      fontSize: 12,
                      fontWeight: 500,
                      cursor: "pointer",
                      border: sel
                        ? "1.5px solid #6366F1"
                        : "1.5px solid #E5E7EB",
                      backgroundColor: sel ? (darkMode ? "#1E3A8A" : "#EEF2FF") : (darkMode ? "#374151" : "#F9FAFB"),
                      color: sel ? (darkMode ? "#DBEAFE" : "#4338CA") : (darkMode ? "#D1D5DB" : "#6B7280"),
                    }}
                  >
                    {cap(t)}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() =>
                setTypes(
                  types.length === ALL_TEST_TYPES.length
                    ? ["accessibility"]
                    : [...ALL_TEST_TYPES],
                )
              }
              style={{
                marginTop: 8,
                fontSize: 12,
                color: "#6366F1",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 0,
              }}
            >
              {types.length === ALL_TEST_TYPES.length
                ? "Deselect all"
                : "Select all"}
            </button>
          </div>

          {/* Accessibility options (shown when accessibility is selected) */}
          {types.includes("accessibility") && (
            <div
              style={{
                marginBottom: 18,
                padding: 16,
                backgroundColor: darkMode ? "#1E3A8A" : "#F8FAFF",
                borderRadius: 10,
                border: darkMode ? "1px solid #1E40AF" : "1px solid #E0E7FF",
              }}
            >
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: darkMode ? "#DBEAFE" : "#4338CA",
                  marginBottom: 12,
                }}
              >
                ♿ Accessibility Options
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12,
                }}
              >
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: 12,
                      fontWeight: 500,
                      color: darkMode ? "#D1D5DB" : "#6B7280",
                      marginBottom: 4,
                    }}
                  >
                    WCAG Level
                  </label>
                  <select
                    value={wcag}
                    onChange={(e) => setWcag(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "8px 10px",
                      borderRadius: 7,
                      fontSize: 13,
                      border: "1.5px solid #E5E7EB",
                      outline: "none",
                      backgroundColor: darkMode ? "#1F2937" : "#fff",
                      color: darkMode ? "#F9FAFB" : "#111827",
                    }}
                  >
                    <option value="wcag21aa">WCAG 2.1 AA (recommended)</option>
                    <option value="wcag21aaa">WCAG 2.1 AAA</option>
                    <option value="wcag22aa">WCAG 2.2 AA</option>
                    <option value="wcag22aaa">WCAG 2.2 AAA</option>
                  </select>
                </div>
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: 12,
                      fontWeight: 500,
                      color: darkMode ? "#D1D5DB" : "#6B7280",
                      marginBottom: 4,
                    }}
                  >
                    Max Pages to Scan
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={maxUrls}
                    onChange={(e) => setMaxUrls(+e.target.value)}
                    style={{
                      width: "100%",
                      padding: "8px 10px",
                      borderRadius: 7,
                      fontSize: 13,
                      border: "1.5px solid #E5E7EB",
                      outline: "none",
                      boxSizing: "border-box",
                      backgroundColor: darkMode ? "#111827" : "#fff",
                      color: darkMode ? "#F9FAFB" : "#111827",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#6366F1")}
                    onBlur={(e) => (e.target.style.borderColor = "#E5E7EB")}
                  />
                </div>
              </div>
            </div>
          )}

          {error && (
            <div
              style={{
                marginBottom: 16,
                padding: "10px 14px",
                borderRadius: 8,
                fontSize: 13,
                backgroundColor: darkMode ? "#451A1A" : "#FEF2F2",
                border: darkMode ? "1px solid #7F1D1D" : "1px solid #FECACA",
                color: darkMode ? "#FCA5A5" : "#DC2626",
              }}
            >
              {error}
            </div>
          )}

          <div style={{ display: "flex", gap: 12 }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                flex: 1,
                padding: "11px",
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 500,
                border: darkMode ? "1.5px solid #374151" : "1.5px solid #E5E7EB",
                background: darkMode ? "#374151" : "#fff",
                color: darkMode ? "#D1D5DB" : "#374151",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={creating}
              style={{
                flex: 2,
                padding: "11px",
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 600,
                border: "none",
                cursor: creating ? "not-allowed" : "pointer",
                color: "#fff",
                background: creating
                  ? "rgba(99,102,241,.5)"
                  : "linear-gradient(135deg,#4F46E5,#6366F1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              {creating ? (
                <>
                  <Spin size={16} color="#fff" /> Creating…
                </>
              ) : (
                "Create Test"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ─── Impact helpers ────────────────────────────────────────────── */
const IMPACT_STYLE = {
  critical: { bg: "#FEF2F2", c: "#DC2626" },
  serious: { bg: "#FFF7ED", c: "#C2410C" },
  moderate: { bg: "#FEFCE8", c: "#A16207" },
  minor: { bg: "#F0FDF4", c: "#15803D" },
};
const impactStyle = (imp) =>
  IMPACT_STYLE[(imp || "").toLowerCase()] || { bg: "#F3F4F6", c: "#6B7280" };

/* ─── Results Modal ─────────────────────────────────────────────── */
function ResultsModal({ test, token, onClose,darkMode }) {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [err, setErr] = useState("");
  const [showAll, setShowAll] = useState({
    wcag: false,
    viol: false,
    remed: false,
  });

  useEffect(() => {
    testsAPI
      .results(token, test.id)
      .then(setData)
      .catch((e) => setErr(e.message))
      .finally(() => setLoading(false));
  }, [token, test.id]);

  const rpt = data?.accessibility_report; // rich DB report (new path)
  const summary = data?.results?._summary; // legacy raw JSON (old path)

  // Severity counts — prefer DB report, fall back to legacy summary
  const critical = rpt?.total_critical ?? summary?.critical ?? 0;
  const serious = rpt?.total_serious ?? summary?.serious ?? 0;
  const moderate = rpt?.total_moderate ?? summary?.moderate ?? 0;
  const minor = rpt?.total_minor ?? summary?.minor ?? 0;
  const total = rpt?.total_violations ?? summary?.total_violations ?? 0;

  const score = rpt?.asa_score ?? data?.score;
  const wcagLvl = rpt?.wcag_level ?? summary?.wcag_level ?? "—";
  const pages = rpt?.page_summary?.length ?? summary?.pages_tested ?? "—";

  // Tools list from legacy summary
  const tools = summary?.tools_run || [];

  // WCAG scorecard — only failed / partial rows
  const wcagFailed = (rpt?.wcag_scorecard || []).filter(
    (r) => r.status && r.status !== "PASS",
  );
  const wcagShow = showAll.wcag ? wcagFailed : wcagFailed.slice(0, 15);

  // Violation matrix — sorted by impact severity
  const impactOrder = { critical: 0, serious: 1, moderate: 2, minor: 3 };
  const allViols = [...(rpt?.violation_matrix || [])].sort(
    (a, b) =>
      (impactOrder[(a.impact || "").toLowerCase()] ?? 9) -
      (impactOrder[(b.impact || "").toLowerCase()] ?? 9),
  );
  const violShow = showAll.viol ? allViols : allViols.slice(0, 20);

  // Remediation queue
  const allRemed = rpt?.remediation_queue || [];
  const remedShow = showAll.remed ? allRemed : allRemed.slice(0, 10);

  // Progress log
  const progressLog = data?.progress_log || [];

  const ScoreRing = ({ val }) => {
    const color = val >= 80 ? "#22C55E" : val >= 60 ? "#EAB308" : "#EF4444";
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: 110,
          height: 110,
          borderRadius: "50%",
          border: `6px solid ${color}`,
          backgroundColor: `${color}18`,
          flexShrink: 0,
        }}
      >
        <span style={{ fontSize: 30, fontWeight: 800, color, lineHeight: 1 }}>
          {val != null ? Math.round(val) : "—"}
        </span>
        <span style={{ fontSize: 11, color: "#6B7280", marginTop: 4 }}>
          ASA Score
        </span>
      </div>
    );
  };

  const SectionTitle = ({ children }) => (
    <div
      style={{
        fontSize: 14,
        fontWeight: 700,
        color: darkMode ? "#F9FAFB" : "#111827",
        marginBottom: 10,
        paddingBottom: 6,
        borderBottom: "1px solid #E5E7EB",
      }}
    >
      {children}
    </div>
  );

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,.5)",
        zIndex: 60,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        style={{
          backgroundColor: darkMode ? "#1F2937" : "#fff",
          borderRadius: 16,
          width: "100%",
          maxWidth: 760,
          maxHeight: "90vh",
          overflowY: "auto",
          boxShadow: "0 24px 80px rgba(0,0,0,.2)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "20px 24px",
            borderBottom: darkMode
              ? "1px solid #374151"
              : "1px solid #E5E7EB",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            position: "sticky",
            top: 0,
            backgroundColor: darkMode ? "#1F2937" : "#fff",
            zIndex: 1,
          }}
        >
          <div>
            <h2
              style={{
                fontSize: 17,
                fontWeight: 700,
                color: darkMode ? "#F9FAFB" : "#111827",
                margin: 0,
              }}
            >
              Accessibility Report
            </h2>
            <div style={{ fontSize: 12, color: darkMode ? "#F9FAFB" : "#111827", marginTop: 2 }}>
              {getDomain(test.url)}
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              width: 30,
              height: 30,
              borderRadius: 8,
              border: "none",
              background: darkMode ? "#374151" : "#F3F4F6",
              cursor: "pointer",
              fontSize: 18,
              color: darkMode ? "#D1D5DB" : "#6B7280",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ×
          </button>
        </div>

        <div style={{ padding: "24px", flex: 1, overflowY: "auto" }}>
          {loading && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                padding: 48,
              }}
            >
              <Spin size={28} />{" "}
              <span style={{ color: darkMode ? "#D1D5DB" : "#6B7280", fontSize: 15 }}>
                Loading results…
              </span>
            </div>
          )}

          {err && (
            <div
              style={{
                padding: 20,
                backgroundColor: "#FEF2F2",
                borderRadius: 10,
                color: "#DC2626",
                fontSize: 14,
              }}
            >
              {err}
            </div>
          )}

          {!loading && !err && data && (
            <>
              {/* ── Score + Stats row ─────────────────────────────── */}
              <div
                style={{
                  display: "flex",
                  gap: 20,
                  alignItems: "center",
                  marginBottom: 20,
                }}
              >
                <ScoreRing val={score} />
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: "#374151",
                      marginBottom: 10,
                    }}
                  >
                    Accessibility Surface Score
                  </div>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3,1fr)",
                      gap: 8,
                    }}
                  >
                    {[
                      { label: "Pages Tested", value: pages },
                      {
                        label: "WCAG Level",
                        value: (wcagLvl || "—").toUpperCase(),
                      },
                      { label: "Total Issues", value: total },
                    ].map(({ label, value }) => (
                      <div
                        key={label}
                        style={{
                          padding: "8px 12px",
                          backgroundColor: darkMode ? "#374151" : "#F9FAFB",
                          borderRadius: 8,
                        }}
                      >
                        <div
                          style={{
                            fontSize: 10,
                            color: "#9CA3AF",
                            fontWeight: 500,
                            marginBottom: 2,
                          }}
                        >
                          {label.toUpperCase()}
                        </div>
                        <div
                          style={{
                            fontSize: 15,
                            fontWeight: 700,
                            color: "#111827",
                          }}
                        >
                          {value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ── Violations by Severity ────────────────────────── */}
              <div style={{ marginBottom: 20 }}>
                <SectionTitle>Violations by Severity</SectionTitle>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4,1fr)",
                    gap: 8,
                  }}
                >
                  {[
                    {
                      label: "Critical",
                      val: critical,
                      bg: "#FEF2F2",
                      c: "#DC2626",
                      bar: "#EF4444",
                    },
                    {
                      label: "Serious",
                      val: serious,
                      bg: "#FFF7ED",
                      c: "#C2410C",
                      bar: "#F97316",
                    },
                    {
                      label: "Moderate",
                      val: moderate,
                      bg: "#FEFCE8",
                      c: "#A16207",
                      bar: "#EAB308",
                    },
                    {
                      label: "Minor",
                      val: minor,
                      bg: "#F0FDF4",
                      c: "#15803D",
                      bar: "#22C55E",
                    },
                  ].map(({ label, val, bg, c, bar }) => (
                    <div
                      key={label}
                      style={{
                        padding: "12px 14px",
                        backgroundColor: bg,
                        borderRadius: 10,
                        textAlign: "center",
                      }}
                    >
                      <div
                        style={{
                          fontSize: 26,
                          fontWeight: 800,
                          color: c,
                          lineHeight: 1,
                          marginBottom: 3,
                        }}
                      >
                        {val}
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          color: "#6B7280",
                          fontWeight: 500,
                        }}
                      >
                        {label}
                      </div>
                      <div
                        style={{
                          marginTop: 6,
                          height: 3,
                          borderRadius: 9999,
                          backgroundColor: "rgba(0,0,0,.08)",
                        }}
                      >
                        <div
                          style={{
                            height: 3,
                            borderRadius: 9999,
                            backgroundColor: bar,
                            width: `${Math.min(100, (val / (total || 1)) * 100)}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── WCAG Scorecard (failed criteria) ──────────────── */}
              {wcagFailed.length > 0 && (
                <div style={{ marginBottom: 20 }}>
                  <SectionTitle>
                    WCAG Scorecard — Failed Criteria ({wcagFailed.length})
                  </SectionTitle>
                  <div style={{ overflowX: "auto" }}>
                    <table
                      style={{
                        width: "100%",
                        borderCollapse: "collapse",
                        fontSize: 12,
                      }}
                    >
                      <thead>
                        <tr style={{ backgroundColor: darkMode ? "#1F2937" : "#F9FAFB" }}>
                          {[
                            "SC",
                            "Level",
                            "Principle",
                            "Failures",
                            "Status",
                            "Tools",
                          ].map((h) => (
                            <th
                              key={h}
                              style={{
                                padding: "7px 10px",
                                textAlign: "left",
                                fontWeight: 600,
                                color: darkMode ? "#D1D5DB" : "#6B7280",
                                borderBottom: "1px solid #E5E7EB",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {wcagShow.map((r, i) => (
                          <tr
                            key={i}
                            style={{ borderBottom: darkMode ? "1px solid #374151" : "1px solid #F3F4F6" }}
                          >
                            <td
                              style={{
                                padding: "6px 10px",
                                fontWeight: 600,
                                color: darkMode ? "#DBEAFE" : "#4338CA",
                              }}
                            >
                              {r.wcag_sc}
                            </td>
                            <td
                              style={{ padding: "6px 10px", color: darkMode ? "#D1D5DB" : "#6B7280" }}
                            >
                              {r.level}
                            </td>
                            <td
                              style={{
                                padding: "6px 10px",
                                color: darkMode ? "#F9FAFB" : "#374151",
                                maxWidth: 140,
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {r.principle}
                            </td>
                            <td
                              style={{
                                padding: "6px 10px",
                                fontWeight: 700,
                                color: darkMode ? "#FCA5A5" : "#DC2626",
                                textAlign: "center",
                              }}
                            >
                              {r.failures}
                            </td>
                            <td style={{ padding: "6px 10px" }}>
                              <span
                                style={{
                                  padding: "2px 7px",
                                  borderRadius: 9999,
                                  fontSize: 11,
                                  fontWeight: 600,
                                  backgroundColor:
                                    r.status === "FAIL" ? "#FEE2E2" : "#FEF9C3",
                                  color:
                                    r.status === "FAIL" ? "#DC2626" : "#A16207",
                                }}
                              >
                                {r.status}
                              </span>
                            </td>
                            <td
                              style={{
                                padding: "6px 10px",
                                color: darkMode ? "#D1D5DB" : "#6B7280",
                                maxWidth: 160,
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {r.tools}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {wcagFailed.length > 15 && (
                    <button
                      onClick={() =>
                        setShowAll((p) => ({ ...p, wcag: !p.wcag }))
                      }
                      style={{
                        marginTop: 8,
                        fontSize: 12,
                        color: "#6366F1",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: 0,
                      }}
                    >
                      {showAll.wcag
                        ? "▲ Show less"
                        : `▼ Show all ${wcagFailed.length} failed criteria`}
                    </button>
                  )}
                </div>
              )}

              {/* ── Violation Matrix ──────────────────────────────── */}
              {allViols.length > 0 && (
                <div style={{ marginBottom: 20 }}>
                  <SectionTitle>
                    Violations ({allViols.length} total)
                  </SectionTitle>
                  <div
                    style={{ display: "flex", flexDirection: "column", gap: 6 }}
                  >
                    {violShow.map((v, i) => {
                      const is = impactStyle(v.impact);
                      return (
                        <div
                          key={i}
                          style={{
                            padding: "10px 12px",
                            backgroundColor: darkMode ? "#1F2937" : "#FAFAFA",
                            borderRadius: 8,
                            border: darkMode ? "1px solid #374151" : "1px solid #E5E7EB",
                            display: "flex",
                            gap: 10,
                            alignItems: "flex-start",
                          }}
                        >
                          <span
                            style={{
                              padding: "2px 8px",
                              borderRadius: 9999,
                              fontSize: 11,
                              fontWeight: 700,
                              backgroundColor: is.bg,
                              color: is.c,
                              flexShrink: 0,
                              marginTop: 1,
                            }}
                          >
                            {v.impact || "—"}
                          </span>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div
                              style={{
                                fontSize: 12,
                                fontWeight: 600,
                                color: darkMode ? "#F9FAFB" : "#111827",
                                marginBottom: 2,
                              }}
                            >
                              {v.rule || "—"}{" "}
                              <span
                                style={{ fontWeight: 400, color: "#9CA3AF" }}
                              >
                                ({v.wcag_sc})
                              </span>
                            </div>
                            <div
                              style={{
                                fontSize: 12,
                                color: darkMode ? "#D1D5DB" : "#6B7280",
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                              }}
                            >
                              {v.description}
                            </div>
                            <div
                              style={{
                                fontSize: 11,
                                color: "#9CA3AF",
                                marginTop: 2,
                              }}
                            >
                              <span style={{ marginRight: 10 }}>
                                Tool: <b>{v.tool}</b>
                              </span>
                              {v.elements > 0 && (
                                <span style={{ marginRight: 10 }}>
                                  Elements: <b>{v.elements}</b>
                                </span>
                              )}
                              {v.url && (
                                <span
                                  style={{
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                  }}
                                >
                                  {v.url?.replace(/https?:\/\/[^/]+/, "")}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  {allViols.length > 20 && (
                    <button
                      onClick={() =>
                        setShowAll((p) => ({ ...p, viol: !p.viol }))
                      }
                      style={{
                        marginTop: 8,
                        fontSize: 12,
                        color: "#6366F1",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: 0,
                      }}
                    >
                      {showAll.viol
                        ? "▲ Show less"
                        : `▼ Show all ${allViols.length} violations`}
                    </button>
                  )}
                </div>
              )}

              {/* ── Remediation Queue ─────────────────────────────── */}
              {allRemed.length > 0 && (
                <div style={{ marginBottom: 20 }}>
                  <SectionTitle>
                    Remediation Queue (top {remedShow.length} of{" "}
                    {allRemed.length})
                  </SectionTitle>
                  <div
                    style={{ display: "flex", flexDirection: "column", gap: 6 }}
                  >
                    {remedShow.map((r, i) => {
                      const is = impactStyle(r.impact);
                      return (
                        <div
                          key={i}
                          style={{
                            display: "flex",
                            gap: 10,
                            padding: "10px 12px",
                            borderRadius: 8,
                            backgroundColor: darkMode ? "#1F2937" : "#FAFAFA",
                            border: darkMode ? "1px solid #374151" : "1px solid #E5E7EB",
                            alignItems: "flex-start",
                          }}
                        >
                          <div
                            style={{
                              width: 22,
                              height: 22,
                              borderRadius: "50%",
                              backgroundColor: darkMode ? "#1E3A8A" : "#4338CA",
                              color: "#fff",
                              fontSize: 11,
                              fontWeight: 700,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                            }}
                          >
                            {r.priority}
                          </div>
                          <div style={{ flex: 1 }}>
                            <div
                              style={{
                                display: "flex",
                                gap: 6,
                                alignItems: "center",
                                marginBottom: 3,
                                flexWrap: "wrap",
                              }}
                            >
                              <span
                                style={{
                                  fontSize: 12,
                                  fontWeight: 600,
                                  color: darkMode ? "#F9FAFB" : "#111827",
                                }}
                              >
                                {r.rule || r.wcag_sc}
                              </span>
                              <span
                                style={{
                                  padding: "1px 7px",
                                  borderRadius: 9999,
                                  fontSize: 11,
                                  fontWeight: 600,
                                  backgroundColor: is.bg,
                                  color: is.c,
                                }}
                              >
                                {r.impact}
                              </span>
                              <span style={{ fontSize: 11, color: darkMode ? "#D1D5DB" : "#6B7280" }}>
                                WCAG {r.wcag_sc}
                              </span>
                              {r.elements > 0 && (
                                <span
                                  style={{ fontSize: 11, color: darkMode ? "#D1D5DB" : "#6B7280" }}
                                >
                                  {r.elements} element
                                  {r.elements !== 1 ? "s" : ""}
                                </span>
                              )}
                            </div>
                            <div style={{ fontSize: 12, color: darkMode ? "#D1D5DB" : "#6B7280" }}>
                              {r.description}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  {allRemed.length > 10 && (
                    <button
                      onClick={() =>
                        setShowAll((p) => ({ ...p, remed: !p.remed }))
                      }
                      style={{
                        marginTop: 8,
                        fontSize: 12,
                        color: "#6366F1",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: 0,
                      }}
                    >
                      {showAll.remed
                        ? "▲ Show less"
                        : `▼ Show all ${allRemed.length} items`}
                    </button>
                  )}
                </div>
              )}

              {/* ── Tools Executed (legacy) ───────────────────────── */}
              {tools.length > 0 && (
                <div style={{ marginBottom: 16 }}>
                  <SectionTitle>Tools Executed</SectionTitle>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {tools.map((t) => (
                      <span
                        key={t}
                        style={{
                          padding: "3px 10px",
                          borderRadius: 9999,
                          fontSize: 11,
                          fontWeight: 500,
                          backgroundColor: darkMode ? "#1E3A8A" : "#EEF2FF",
                          color: darkMode ? "#DBEAFE" : "#4338CA",
                          border: darkMode ? "1px solid #1E40AF" : "1px solid #C7D2FE",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* ── Execution Log ─────────────────────────────────── */}
              {progressLog.length > 0 && (
                <div style={{ marginBottom: 16 }}>
                  <SectionTitle>Execution Log</SectionTitle>
                  <div
                    style={{
                      backgroundColor: darkMode ? "#1E3A8A" : "#F8FAFF",
                      borderRadius: 8,
                      border: darkMode ? "1px solid #1E40AF" : "1px solid #E0E7FF",
                      padding: "10px 14px",
                    }}
                  >
                    {progressLog.map((step, i) => (
                      <div
                        key={i}
                        style={{
                          display: "flex",
                          gap: 10,
                          alignItems: "flex-start",
                          padding: "4px 0",
                          borderBottom:
                            i < progressLog.length - 1
                              ? "1px solid #E0E7FF"
                              : "none",
                        }}
                      >
                        <span
                          style={{
                            fontSize: 10,
                            color: "#9CA3AF",
                            whiteSpace: "nowrap",
                            marginTop: 1,
                          }}
                        >
                          {new Date(step.ts).toLocaleTimeString()}
                        </span>
                        <span style={{ fontSize: 12, color: darkMode ? "#F9FAFB" : "#374151" }}>
                          {step.msg}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Error detail */}
              {data.status === "failed" && data.error && (
                <div
                  style={{
                    padding: 14,
                    backgroundColor: darkMode ? "#451A1A" : "#FEF2F2",
                    borderRadius: 8,
                    fontSize: 13,
                    color: darkMode ? "#FCA5A5" : "#DC2626",
                  }}
                >
                  <strong>Error:</strong> {data.error}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function ReportsPanel({ reports, loading, error, onOpenReport,darkMode }) {
  const completedReports = reports.filter(
    (report) => report.accessibility_report,
  );
  const totalReports = reports.length;
  const avgScore = completedReports.length
    ? Math.round(
        completedReports.reduce(
          (sum, report) => sum + (report.accessibility_report?.asa_score || 0),
          0,
        ) / completedReports.length,
      )
    : null;
  const avgViolations = completedReports.length
    ? Math.round(
        completedReports.reduce(
          (sum, report) =>
            sum + (report.accessibility_report?.total_violations || 0),
          0,
        ) / completedReports.length,
      )
    : null;

  const SummaryCard = ({ label, value, hint }) => (
    <div
      style={{
        backgroundColor: darkMode ? "#1F2937" : "#fff",
        borderRadius: 12,
        border: "1px solid #E5E7EB",
        padding: 20,
      }}
    >
      <div
        style={{
          fontSize: 12,
          color: "#9CA3AF",
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: "0.05em",
          marginBottom: 8,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 28,
          fontWeight: 700,
          color: darkMode ? "#F9FAFB" : "#111827",
          marginBottom: 4,
        }}
      >
        {value}
      </div>
      <div style={{ fontSize: 13, color: darkMode ? "#D1D5DB" : "#6B7280" }}>{hint}</div>
    </div>
  );

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 16,
          marginBottom: 24,
          flexWrap: "wrap",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: 30,
              fontWeight: 700,
              color: darkMode ? "#F9FAFB" : "#111827",
              margin: "0 0 8px",
            }}
          >
            Executed Reports
          </h1>
          <p style={{ fontSize: 15, color: darkMode ? "#F9FAFB" : "#111827", margin: 0 }}>
            User-specific executed tests and their stored accessibility report
            summaries
          </p>
        </div>
        <div style={{ fontSize: 13, color: "#6B7280" }}>
          Showing the latest executed tests for the current account
        </div>
      </div>

      {error && (
        <div
          style={{
            marginBottom: 20,
            padding: "12px 16px",
            backgroundColor: darkMode ? "#451A1A" : "#FEF2F2",
            border: darkMode ? "1px solid #7F1D1D" : "1px solid #FECACA",
            borderRadius: 10,
            fontSize: 13,
            color: darkMode ? "#FCA5A5" : "#DC2626",
          }}
        >
          {error}
        </div>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: 24,
          marginBottom: 32,
        }}
      >
        <SummaryCard
          label="Total Executed"
          value={totalReports}
          hint="Tests returned by the reports endpoint"
        />
        <SummaryCard
          label="With Reports"
          value={completedReports.length}
          hint="Tests with a linked accessibility summary"
        />
        <SummaryCard
          label="Average Score"
          value={avgScore ?? "—"}
          hint="Average ASA score across completed reports"
        />
        <SummaryCard
          label="Avg Violations"
          value={avgViolations ?? "—"}
          hint="Average total violations per completed report"
        />
      </div>

      <div
        style={{
          backgroundColor: darkMode ? "#1F2937" : "#fff",
          borderRadius: 12,
          border: darkMode ? "1px solid #374151" : "1px solid #E5E7EB",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "24px",
            borderBottom: darkMode ? "1px solid #374151" : "1px solid #E5E7EB",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <h2
            style={{
              fontSize: 18,
              fontWeight: 700,
              color: darkMode ? "#F9FAFB" : "#111827",
              margin: 0,
            }}
          >
            Report Feed
          </h2>
          <span style={{ fontSize: 13, color: "#9CA3AF" }}>
            {totalReports} report{totalReports === 1 ? "" : "s"}
          </span>
        </div>

        {loading ? (
          <div
            style={{ padding: 48, display: "flex", justifyContent: "center" }}
          >
            <Spin size={28} />
          </div>
        ) : totalReports === 0 ? (
          <div style={{ padding: "48px 24px", textAlign: "center" }}>
            <h3
              style={{
                fontSize: 16,
                fontWeight: 600,
                color: darkMode ? "#F9FAFB" : "#111827",
                margin: "0 0 8px",
              }}
            >
              No executed reports yet
            </h3>
            <p style={{ fontSize: 14, color: darkMode ? "#D1D5DB" : "#6B7280", margin: 0 }}>
              Run a test to populate this tab with report summaries.
            </p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column" }}>
            {reports.map((report, index) => {
              const reportSummary = report.accessibility_report;
              const score = reportSummary?.asa_score;
              const wcagLevel = reportSummary?.wcag_level || "—";
              const siteType = reportSummary?.site_type || "—";
              const totalViolations = reportSummary?.total_violations;
              const severity = [
                [
                  "Critical",
                  reportSummary?.total_critical || 0,
                  "#DC2626",
                  "#FEF2F2",
                ],
                [
                  "Serious",
                  reportSummary?.total_serious || 0,
                  "#C2410C",
                  "#FFF7ED",
                ],
                [
                  "Moderate",
                  reportSummary?.total_moderate || 0,
                  "#A16207",
                  "#FEFCE8",
                ],
                [
                  "Minor",
                  reportSummary?.total_minor || 0,
                  "#15803D",
                  "#F0FDF4",
                ],
              ];

              return (
                <div
                  key={report.test_id}
                  style={{
                    padding: 24,
                    borderBottom:
                      index === reports.length - 1
                        ? "none"
                        : darkMode ? "1px solid #374151" : "1px solid #F3F4F6",
                    display: "flex",
                    gap: 20,
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                  }}
                >
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 14,
                      flexShrink: 0,
                      background: getDomainGrad(report.url),
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                      fontSize: 18,
                      fontWeight: 800,
                    }}
                  >
                    {getInitial(report.url)}
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: 12,
                        flexWrap: "wrap",
                        marginBottom: 10,
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            fontSize: 15,
                            fontWeight: 700,
                            color: "#111827",
                            marginBottom: 4,
                            wordBreak: "break-word",
                          }}
                        >
                          {getDomain(report.url)}
                        </div>
                        <div
                          style={{
                            fontSize: 13,
                            color: "#6B7280",
                            wordBreak: "break-all",
                          }}
                        >
                          {report.url}
                        </div>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          gap: 8,
                          alignItems: "center",
                          flexWrap: "wrap",
                        }}
                      >
                        <StatusBadge status={report.status} />
                        <span
                          style={{
                            padding: "2px 10px",
                            borderRadius: 9999,
                            fontSize: 12,
                            fontWeight: 600,
                            backgroundColor: "#EEF2FF",
                            color: "#4338CA",
                          }}
                        >
                          Test #{report.test_id}
                        </span>
                      </div>
                    </div>

                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns:
                          "repeat(auto-fit, minmax(160px, 1fr))",
                        gap: 10,
                        marginBottom: 14,
                      }}
                    >
                      <div
                        style={{
                          padding: "10px 12px",
                          backgroundColor: darkMode ? "#374151" : "#F9FAFB",
                          borderRadius: 10,
                        }}
                      >
                        <div
                          style={{
                            fontSize: 11,
                            color: "#9CA3AF",
                            fontWeight: 600,
                            marginBottom: 3,
                          }}
                        >
                          ASA SCORE
                        </div>
                        <div
                          style={{
                            fontSize: 18,
                            fontWeight: 700,
                            color: darkMode ? "#F9FAFB" : "#111827",
                          }}
                        >
                          {score ?? "—"}
                        </div>
                      </div>
                      <div
                        style={{
                          padding: "10px 12px",
                          backgroundColor: darkMode ? "#374151" : "#F9FAFB",
                          borderRadius: 10,
                        }}
                      >
                        <div
                          style={{
                            fontSize: 11,
                            color: "#9CA3AF",
                            fontWeight: 600,
                            marginBottom: 3,
                          }}
                        >
                          WCAG LEVEL
                        </div>
                        <div
                          style={{
                            fontSize: 18,
                            fontWeight: 700,
                            color: darkMode ? "#F9FAFB" : "#111827",
                          }}
                        >
                          {String(wcagLevel).toUpperCase()}
                        </div>
                      </div>
                      <div
                        style={{
                          padding: "10px 12px",
                          backgroundColor: darkMode ? "#374151" : "#F9FAFB",
                          borderRadius: 10,
                        }}
                      >
                        <div
                          style={{
                            fontSize: 11,
                            color: "#9CA3AF",
                            fontWeight: 600,
                            marginBottom: 3,
                          }}
                        >
                          SITE TYPE
                        </div>
                        <div
                          style={{
                            fontSize: 18,
                            fontWeight: 700,
                            color: darkMode ? "#F9FAFB" : "#111827",
                          }}
                        >
                          {siteType}
                        </div>
                      </div>
                      <div
                        style={{
                          padding: "10px 12px",
                          backgroundColor: darkMode ? "#374151" : "#F9FAFB",
                          borderRadius: 10,
                        }}
                      >
                        <div
                          style={{
                            fontSize: 11,
                            color: "#9CA3AF",
                            fontWeight: 600,
                            marginBottom: 3,
                          }}
                        >
                          TOTAL VIOLATIONS
                        </div>
                        <div
                          style={{
                            fontSize: 18,
                            fontWeight: 700,
                            color: darkMode ? "#F9FAFB" : "#111827",
                          }}
                        >
                          {totalViolations ?? "—"}
                        </div>
                      </div>
                    </div>

                    {reportSummary ? (
                      <>
                        <div
                          style={{
                            display: "flex",
                            gap: 8,
                            flexWrap: "wrap",
                            marginBottom: 14,
                          }}
                        >
                          {severity.map(([label, value, color, background]) => (
                            <span
                              key={label}
                              style={{
                                padding: "4px 10px",
                                borderRadius: 9999,
                                fontSize: 12,
                                fontWeight: 600,
                                backgroundColor: background,
                                color,
                              }}
                            >
                              {label}: {value}
                            </span>
                          ))}
                        </div>
                        <div
                          style={{
                            fontSize: 13,
                            color: "#6B7280",
                            lineHeight: 1.6,
                          }}
                        >
                          <strong style={{ color: darkMode ? "#F9FAFB" : "#111827" }}>Target:</strong>{" "}
                          {reportSummary.target_url || report.url} <br />
                          <strong style={{ color: darkMode ? "#F9FAFB" : "#111827" }}>
                            Report ID:
                          </strong>{" "}
                          {report.accessibility_report_id ?? "—"} <br />
                          <strong style={{ color: darkMode ? "#F9FAFB" : "#111827" }}>
                            Completed:
                          </strong>{" "}
                          {report.completed_at
                            ? new Date(report.completed_at).toLocaleString()
                            : "Not completed yet"}
                        </div>
                      </>
                    ) : (
                      <div
                        style={{
                          fontSize: 13,
                          color: "#6B7280",
                          lineHeight: 1.6,
                        }}
                      >
                        This execution has no stored accessibility summary yet.
                        Once the agent completes, the report tab will show the
                        linked summary here.
                      </div>
                    )}

                    <div
                      style={{
                        display: "flex",
                        gap: 10,
                        marginTop: 16,
                        flexWrap: "wrap",
                      }}
                    >
                      <button
                        onClick={() => onOpenReport(report)}
                        style={{
                          padding: "8px 14px",
                          borderRadius: 8,
                          fontSize: 13,
                          fontWeight: 600,
                          border: "none",
                          cursor: "pointer",
                          color: "#fff",
                          background: "linear-gradient(135deg,#4F46E5,#6366F1)",
                        }}
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Main Dashboard ────────────────────────────────────────────── */
export default function Dashboard() {
  const { user, token, logout, setUser } = useAuth();
  const navigate = useNavigate();

  const [activeNav, setActiveNav] = useState("overview");
  const [tests, setTests] = useState([]);
  const [reports, setReports] = useState([]);
  const [subscription, setSubscription] = useState(null);
  const [loadingTests, setLoadingTests] = useState(true);
  const [loadingReports, setLoadingReports] = useState(true);
  const [reportError, setReportError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const fileInputRef = useRef(null);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [profileAction, setProfileAction] = useState(null);
  const profileMenuRef = useRef(null);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [viewingTest, setViewingTest] = useState(null); // test shown in results modal
  const [runningIds, setRunningIds] = useState(new Set()); // IDs being run (local)
  const [runError, setRunError] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [changePasswordData, setChangePasswordData] = useState({
    current: "",
    new: "",
    confirm: "",
  });
  const [changePasswordLoading, setChangePasswordLoading] = useState(false);
  const [changePasswordError, setChangePasswordError] = useState("");
  const [changePasswordSuccess, setChangePasswordSuccess] = useState("");
  const [settingsView, setSettingsView] = useState("categories"); // 'categories' or 'password-security'

  const pollRef = useRef(null);

  /* ── Data fetching ── */
  const fetchTests = useCallback(async () => {
    if (!token) return;
    try {
      const data = await testsAPI.list(token);
      setTests((data.tests || []).map(normalizeTest));
    } catch {
      /* silent */
    } finally {
      setLoadingTests(false);
    }
  }, [token]);

  const fetchSubscription = useCallback(async () => {
    if (!token) return;
    try {
      setSubscription(await subscriptionAPI.me(token));
    } catch {
      /* silent */
    }
  }, [token]);

  const fetchReports = useCallback(async () => {
    if (!token) return;
    try {
      setReportError("");
      const data = await testsAPI.reports(token, 1, 20);
      setReports(data.items || []);
    } catch (err) {
      setReportError(err.message);
    } finally {
      setLoadingReports(false);
    }
  }, [token]);

  useEffect(() => {
    fetchTests();
    fetchSubscription();
    fetchReports();
  }, [fetchTests, fetchSubscription, fetchReports]);

  /* ── Live polling: refresh every 3s while any test is running ── */
  useEffect(() => {
    const hasRunning = tests.some((t) => t.status === "running");
    if (!hasRunning) {
      if (pollRef.current) {
        clearInterval(pollRef.current);
        pollRef.current = null;
      }
      return;
    }

    if (pollRef.current) {
      clearInterval(pollRef.current);
      pollRef.current = null;
    }

    pollRef.current = setInterval(async () => {
      try {
        const data = await testsAPI.list(token);
        const updated = (data.tests || []).map(normalizeTest);
        setTests(updated);
        // remove from local running set if done
        setRunningIds((prev) => {
          const next = new Set(prev);
          updated.forEach((t) => {
            if (t.status !== "running") next.delete(t.id);
          });
          return next;
        });
      } catch {
        /* silent */
      }
    }, 3000);

    return () => {
      if (pollRef.current) {
        clearInterval(pollRef.current);
        pollRef.current = null;
      }
    };
  }, [tests, token]);

  /*---- Tap anywhere to close Icon-bar ----*/
  useEffect(() => {

    const handleClickOutside = (event) => {

      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target)
      ) {
        setShowProfileMenu(false);
      }

    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {

      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );

    };

  }, []);

  /* ── Run a test ── */
  const handleRun = async (testId) => {
    setRunError("");
    setRunningIds((prev) => new Set([...prev, testId]));
    // optimistically mark as running in UI
    setTests((prev) =>
      prev.map((t) =>
        t.id === testId ? { ...t, status: "running", progress: 0 } : t,
      ),
    );
    try {
      await testsAPI.run(token, testId);
    } catch (err) {
      setRunError(err.message);
      setRunningIds((prev) => {
        const n = new Set(prev);
        n.delete(testId);
        return n;
      });
      setTests((prev) =>
        prev.map((t) => (t.id === testId ? { ...t, status: "pending" } : t)),
      );
    }
  };

  /* ── Stats ── */
  const total = tests.length;
  const completed = tests.filter((t) => t.status === "completed");
  const passed = completed.filter((t) => (t.score ?? 0) >= 70).length;
  const warnings = tests.filter(
    (t) =>
      t.status === "failed" ||
      (t.score !== null && t.score < 70 && t.status === "completed"),
  ).length;
  const avgScore = completed.length
    ? Math.round(
        completed.reduce((s, t) => s + (t.score || 0), 0) / completed.length,
      )
    : null;
  const showReports = activeNav === "reports";

  /* ── Subscription info ── */
  const tier = subscription?.tier || "free";
  const tierLabel = TIER_LABELS[tier];
  const tierLimit = TIER_LIMITS[tier];
  const usageText =
    tierLimit === Infinity ? `${total} / ∞` : `${total} / ${tierLimit}`;

  /* ── Activity feed ── */
  const activity = [...tests]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 4)
    .map((t) => ({
      dot:
        t.status === "completed"
          ? "#22C55E"
          : t.status === "running"
            ? "#3B82F6"
            : t.status === "failed"
              ? "#EF4444"
              : "#9CA3AF",
      text: (
        <>
          {t.status === "completed"
            ? "Completed"
            : t.status === "running"
              ? "Running"
              : "Created"}{" "}
          — <b>{getDomain(t.url)}</b>
        </>
      ),
      time: timeAgo(t.created_at),
    }));

  /* ── Test type distribution ── */
  const typeCounts = Object.fromEntries(ALL_TEST_TYPES.map((t) => [t, 0]));
  tests.forEach((t) =>
    (parseConfig(t.config || "{}").test_types || []).forEach((tp) => {
      if (tp in typeCounts) typeCounts[tp]++;
    }),
  );
  const maxCount = Math.max(...Object.values(typeCounts), 1);

  /* ── User display ── */
  const userEmail = user?.email || "";
  const displayName =
    userEmail
      .split("@")[0]
      .replace(/[._-]/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase()) || "User";
  const initials = displayName
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  /* --- profilePhoto ----*/
  const profilePhoto = user?.profile_photo
    ? `http://127.0.0.1:8000${user.profile_photo}`
    : null;

  console.log("PROFILE =", profilePhoto);
  const handleProfilePhotoUpload = async (file) => {
    if (!file) return;
    setUploadingPhoto(true);

    try {
     // const token = localStorage.getItem("access_token");

      console.log("TOKEN =", token);

      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(
        "http://127.0.0.1:8000/auth/upload-profile-photo",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        },
      );

      const data = await response.json();

      console.log(data);

      if (response.ok) {
        console.log("Profile photo uploaded");

        const updatedUser = {
          ...JSON.parse(localStorage.getItem("user")),
          profile_photo: data.profile_photo,
        };

        localStorage.setItem("user", JSON.stringify(updatedUser));

        setUser(updatedUser);
      } else {
        console.error(data.detail || "Upload failed");
      }
    } catch (err) {
      console.error(err);
      console.error("Upload failed");
    }  finally {

       setUploadingPhoto(false);

    }
  };

  const handleRemoveProfilePhoto = async () => {
    try {
     // const token = localStorage.getItem("access_token");

      await fetch("http://127.0.0.1:8000/auth/remove-profile-photo", {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const updatedUser = {
        ...user,
        profile_photo: null,
      };

      localStorage.setItem("user", JSON.stringify(updatedUser));

      setUser(updatedUser);

      setShowProfileMenu(false);
    } catch (err) {
      console.error(err);
    }
  };

  const openProfileSection = (action) => {
    setShowProfileMenu(false);
    setProfileAction(action);
  };

  const closeProfileAction = () => {
    setProfileAction(null);
    // Reset change password form state
    setChangePasswordData({ current: "", new: "", confirm: "" });
    setChangePasswordLoading(false);
    setChangePasswordError("");
    setChangePasswordSuccess("");
    // Reset settings view
    setSettingsView("categories");
  };

  const handleLogout = () => {
    setShowProfileMenu(false);
    logout();
    window.location.href = "/login";
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (changePasswordData.new !== changePasswordData.confirm) {
      setChangePasswordError("New passwords do not match");
      return;
    }
    setChangePasswordLoading(true);
    setChangePasswordError("");
    setChangePasswordSuccess("");
    try {
      await authAPI.changePassword(token, changePasswordData.current, changePasswordData.new);
      setChangePasswordSuccess("Password changed successfully");
      setChangePasswordData({ current: "", new: "", confirm: "" });
      // Auto-close modal after short delay
      setTimeout(() => {
        closeProfileAction();
      }, 1500);
    } catch (err) {
      setChangePasswordError(err.message);
    } finally {
      setChangePasswordLoading(false);
    }
  };

  /* ── Render ── */
  return (
    <div
      style={{
        backgroundColor: darkMode ? "#111827" : "#F9FAFB",
        color: darkMode ? "#F9FAFB" : "#111827",
        minHeight: "100vh",
        fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
        transition: "0.3s",
      }}
    >
      {profileAction && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(15,23,42,0.45)",
            zIndex: 60,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 16,
          }}
          onClick={closeProfileAction}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 440,
              borderRadius: 18,
              backgroundColor: darkMode ? "#111827" : "#fff",
              border: darkMode ? "1px solid #374151" : "1px solid #E5E7EB",
              boxShadow: darkMode
                ? "0 32px 80px rgba(0,0,0,0.5)"
                : "0 24px 60px rgba(15,23,42,0.12)",
              padding: 24,
              color: darkMode ? "#F9FAFB" : "#111827",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                marginBottom: 14,
              }}
            >
              <div>
                <div style={{ fontSize: 18, fontWeight: 700 }}>
                  {profileAction === "profile"
                    ? "My Profile"
                    : profileAction === "settings"
                    ? "Settings"
                    : profileAction === "subscription"
                    ? "Subscription"
                    : "Change Password"}
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontSize: 13,
                    color: darkMode ? "#9CA3AF" : "#6B7280",
                  }}
                >
                  {profileAction === "profile"
                    ? "View and update your account details."
                    : profileAction === "settings"
                    ? "Manage your account settings and security."
                    : profileAction === "subscription"
                    ? "Review your plan and billing details."
                    : "Use this secure flow to update your password."}
                </div>
              </div>
              <button
                onClick={closeProfileAction}
                style={{
                  border: "none",
                  background: "transparent",
                  color: darkMode ? "#D1D5DB" : "#6B7280",
                  fontSize: 24,
                  lineHeight: 1,
                  cursor: "pointer",
                }}
              >
                ×
              </button>
            </div>
            <div
              style={{
                marginTop: 10,
                fontSize: 14,
                lineHeight: 1.75,
                color: darkMode ? "#D1D5DB" : "#4B5563",
              }}
            >
              {profileAction === "profile" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: 12,
                        overflow: "hidden",
                        flexShrink: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: "linear-gradient(135deg,#6366F1,#4338CA)",
                        color: "#fff",
                        fontWeight: 700,
                        fontSize: 20,
                      }}
                    >
                      {profilePhoto ? (
                        <img
                          src={profilePhoto}
                          alt="profile"
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            objectPosition: "center top",
                          }}
                        />
                      ) : (
                        initials
                      )}
                    </div>
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>
                        {displayName}
                      </div>
                      <div style={{ fontSize: 14, color: darkMode ? "#9CA3AF" : "#6B7280" }}>
                        {userEmail}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 12 }}>
                    <button
                      onClick={() => {
                        fileInputRef.current.click();
                        closeProfileAction();
                      }}
                      style={{
                        flex: 1,
                        padding: "10px 16px",
                        borderRadius: 8,
                        border: "none",
                        background: "linear-gradient(135deg,#4F46E5,#6366F1)",
                        color: "#fff",
                        fontWeight: 600,
                        fontSize: 14,
                        cursor: "pointer",
                      }}
                    >
                      {uploadingPhoto ? "Uploading..." : profilePhoto ? "Change Photo" : "Add Photo"}
                    </button>
                    {profilePhoto && (
                      <button
                        onClick={() => {
                          handleRemoveProfilePhoto();
                          closeProfileAction();
                        }}
                        style={{
                          flex: 1,
                          padding: "10px 16px",
                          borderRadius: 8,
                          border: darkMode ? "1px solid #374151" : "1px solid #E5E7EB",
                          background: "transparent",
                          color: darkMode ? "#FCA5A5" : "#DC2626",
                          fontWeight: 600,
                          fontSize: 14,
                          cursor: "pointer",
                        }}
                      >
                        Remove Photo
                      </button>
                    )}
                  </div>
                </div>
              )}
              {profileAction === "subscription" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      backgroundColor: darkMode ? "#1F2937" : "#F8FAFC",
                      border: darkMode ? "1px solid #374151" : "1px solid #E5E7EB",
                    }}
                  >
                    <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>
                      Current Plan: {tierLabel}
                    </div>
                    <div style={{ fontSize: 14, color: darkMode ? "#9CA3AF" : "#6B7280", marginBottom: 12 }}>
                      Test Usage: {usageText}
                    </div>
                    <div style={{ fontSize: 13, color: darkMode ? "#D1D5DB" : "#4B5563" }}>
                      {tierLimit === Infinity
                        ? "Unlimited tests included"
                        : `${tierLimit} tests per month`}
                    </div>
                  </div>
                  <div style={{ fontSize: 13, color: darkMode ? "#9CA3AF" : "#6B7280" }}>
                    For billing inquiries or plan changes, please contact support.
                  </div>
                </div>
              )}
              {profileAction === "change-password" && (
                <form onSubmit={handleChangePassword} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {changePasswordError && (
                    <div
                      style={{
                        padding: 12,
                        borderRadius: 8,
                        backgroundColor: darkMode ? "#451A1A" : "#FEF2F2",
                        border: darkMode ? "1px solid #7F1D1D" : "1px solid #FECACA",
                        color: darkMode ? "#FCA5A5" : "#DC2626",
                        fontSize: 14,
                      }}
                    >
                      {changePasswordError}
                    </div>
                  )}
                  {changePasswordSuccess && (
                    <div
                      style={{
                        padding: 12,
                        borderRadius: 8,
                        backgroundColor: darkMode ? "#14532D" : "#DCFCE7",
                        border: darkMode ? "1px solid #166534" : "1px solid #BBF7D0",
                        color: darkMode ? "#BBF7D0" : "#166534",
                        fontSize: 14,
                      }}
                    >
                      {changePasswordSuccess}
                    </div>
                  )}
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: 14,
                        fontWeight: 600,
                        color: darkMode ? "#F9FAFB" : "#111827",
                        marginBottom: 6,
                      }}
                    >
                      Current Password
                    </label>
                    <input
                      type="password"
                      value={changePasswordData.current}
                      onChange={(e) =>
                        setChangePasswordData((prev) => ({ ...prev, current: e.target.value }))
                      }
                      style={{
                        width: "100%",
                        padding: "12px 16px",
                        borderRadius: 8,
                        border: darkMode ? "1px solid #374151" : "1px solid #E5E7EB",
                        backgroundColor: darkMode ? "#1F2937" : "#fff",
                        color: darkMode ? "#F9FAFB" : "#111827",
                        fontSize: 14,
                      }}
                      required
                      autoComplete="current-password"
                      autoCorrect="off"
                      autoCapitalize="off"
                      spellCheck="false"
                    />
                  </div>
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: 14,
                        fontWeight: 600,
                        color: darkMode ? "#F9FAFB" : "#111827",
                        marginBottom: 6,
                      }}
                    >
                      New Password
                    </label>
                    <input
                      type="password"
                      value={changePasswordData.new}
                      onChange={(e) =>
                        setChangePasswordData((prev) => ({ ...prev, new: e.target.value }))
                      }
                      style={{
                        width: "100%",
                        padding: "12px 16px",
                        borderRadius: 8,
                        border: darkMode ? "1px solid #374151" : "1px solid #E5E7EB",
                        backgroundColor: darkMode ? "#1F2937" : "#fff",
                        color: darkMode ? "#F9FAFB" : "#111827",
                        fontSize: 14,
                      }}
                      required
                      autoComplete="new-password"
                      autoCorrect="off"
                      autoCapitalize="off"
                      spellCheck="false"
                    />
                  </div>
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: 14,
                        fontWeight: 600,
                        color: darkMode ? "#F9FAFB" : "#111827",
                        marginBottom: 6,
                      }}
                    >
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      value={changePasswordData.confirm}
                      onChange={(e) =>
                        setChangePasswordData((prev) => ({ ...prev, confirm: e.target.value }))
                      }
                      style={{
                        width: "100%",
                        padding: "12px 16px",
                        borderRadius: 8,
                        border: darkMode ? "1px solid #374151" : "1px solid #E5E7EB",
                        backgroundColor: darkMode ? "#1F2937" : "#fff",
                        color: darkMode ? "#F9FAFB" : "#111827",
                        fontSize: 14,
                      }}
                      required
                      autoComplete="new-password"
                      autoCorrect="off"
                      autoCapitalize="off"
                      spellCheck="false"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={changePasswordLoading}
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      borderRadius: 8,
                      border: "none",
                      background: changePasswordLoading
                        ? (darkMode ? "#374151" : "#E5E7EB")
                        : "linear-gradient(135deg,#4F46E5,#6366F1)",
                      color: changePasswordLoading
                        ? (darkMode ? "#9CA3AF" : "#6B7280")
                        : "#fff",
                      fontWeight: 600,
                      fontSize: 14,
                      cursor: changePasswordLoading ? "not-allowed" : "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                    }}
                  >
                    {changePasswordLoading && <Spin size={16} color={darkMode ? "#9CA3AF" : "#6B7280"} />}
                    {changePasswordLoading ? "Changing..." : "Change Password"}
                  </button>
                </form>
              )}
              {profileAction === "settings" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  {settingsView === "categories" && (
                    <div>
                      <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12, color: darkMode ? "#F9FAFB" : "#111827" }}>
                        Settings
                      </h3>
                      <p style={{ fontSize: 14, color: darkMode ? "#9CA3AF" : "#6B7280", marginBottom: 16 }}>
                        Manage your account settings and preferences.
                      </p>
                      <button
                        onClick={() => setSettingsView("password-security")}
                        style={{
                          width: "100%",
                          padding: "12px 16px",
                          borderRadius: 8,
                          border: darkMode ? "1px solid #374151" : "1px solid #E5E7EB",
                          background: darkMode ? "#1F2937" : "#F9FAFB",
                          color: darkMode ? "#F9FAFB" : "#111827",
                          fontWeight: 600,
                          fontSize: 14,
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <span>Password & Security</span>
                        <span style={{ color: darkMode ? "#9CA3AF" : "#6B7280" }}>→</span>
                      </button>
                    </div>
                  )}
                  {settingsView === "password-security" && (
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                        <button
                          onClick={() => setSettingsView("categories")}
                          style={{
                            padding: "8px",
                            borderRadius: 6,
                            border: "none",
                            background: darkMode ? "#374151" : "#F3F4F6",
                            color: darkMode ? "#D1D5DB" : "#6B7280",
                            cursor: "pointer",
                            fontSize: 14,
                          }}
                        >
                          ←
                        </button>
                        <div>
                          <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 4, color: darkMode ? "#F9FAFB" : "#111827" }}>
                            Password & Security
                          </h3>
                          <p style={{ fontSize: 14, color: darkMode ? "#9CA3AF" : "#6B7280", margin: 0 }}>
                            Manage your password and account security settings.
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setProfileAction("change-password");
                        }}
                        style={{
                          width: "100%",
                          padding: "12px 16px",
                          borderRadius: 8,
                          border: darkMode ? "1px solid #374151" : "1px solid #E5E7EB",
                          background: darkMode ? "#1F2937" : "#F9FAFB",
                          color: darkMode ? "#F9FAFB" : "#111827",
                          fontWeight: 600,
                          fontSize: 14,
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <span>Change Password</span>
                        <span style={{ color: darkMode ? "#9CA3AF" : "#6B7280" }}>→</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
            <button
              onClick={closeProfileAction}
              style={{
                marginTop: 24,
                width: "100%",
                borderRadius: 12,
                border: "none",
                background: "linear-gradient(135deg,#4F46E5,#6366F1)",
                color: "#fff",
                fontWeight: 600,
                fontSize: 14,
                padding: "12px 16px",
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
      {/* ── Top Nav ── */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: 64,
          backgroundColor: darkMode ? "#1F2937" : "#fff",
          borderBottom: darkMode
            ? "1px solid #374151"
            : "1px solid #E5E7EB",
          zIndex: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 24px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <svg
            style={{ width: 32, height: 32, color: "#4F46E5" }}
            viewBox="0 0 32 32"
            fill="none"
          >
            <rect width="32" height="32" rx="6" fill="currentColor" />
            <path d="M16 8L24 12V20L16 24L8 20V12L16 8Z" fill="white" />
            <circle cx="16" cy="16" r="3" fill="currentColor" />
          </svg>
          <span style={{fontSize: 18, fontWeight: 700, color: darkMode ? "#F9FAFB" : "#111827",}}>
            WebTesting
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              padding: "6px 12px",
              backgroundColor: darkMode ? "#374151" : "#F3F4F6",
              borderRadius: 8,
              fontSize: 14,
            }}
          >
            <span style={{ color: "#6B7280" }}>Tests:</span>
            <span style={{fontWeight: 600, color: darkMode ? "#F9FAFB" : "#111827", }}>
              {usageText}
            </span>
          </div>
          <span
            style={{
              padding: "4px 10px",
              borderRadius: 9999,
              fontSize: 12,
              fontWeight: 600,
              backgroundColor:
                tier === "free"
                  ? (darkMode ? "#374151" : "#F3F4F6")
                  : tier === "pro"
                    ? (darkMode ? "#1E3A8A" : "#EEF2FF")
                    : (darkMode ? "#14532D" : "#DCFCE7"),
              color:
                tier === "free"
                  ? (darkMode ? "#D1D5DB" : "#6B7280")
                  : tier === "pro"
                    ? (darkMode ? "#DBEAFE" : "#4338CA")
                    : (darkMode ? "#BBF7D0" : "#166534"),
            }}
          >
            {tierLabel}
          </span>
          <button
            onClick={() => setDarkMode(!darkMode)}
            style={{
              padding: "6px 6px",
              borderRadius: 8,
              border: "none",
              display: "flex",
              alignItems: "center",
              minWidth: 54,
              justifyContent: "center",
              fontSize: 20,
              cursor: "pointer",
              background: darkMode ? "#374151" : "#E5E7EB",
              color: darkMode ? "#fff" : "#111827",
              fontWeight: 600,
            }}
          >
            <span style={{ transform: "translateY(-1px)" }}>
              {darkMode ? "🔆" : "☾"}
            </span>
          </button>
          <button
            style={{
              position: "relative",
              padding: 8,
              borderRadius: 8,
              border: "none",
              background: "transparent",
              cursor: "pointer",
            }}
          >
            <svg
              style={{ width: 20, height: 20, color: darkMode ? "#D1D5DB" : "#6B7280" }}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
            <span
              style={{
                position: "absolute",
                top: 6,
                right: 6,
                width: 8,
                height: 8,
                backgroundColor: "#EF4444",
                borderRadius: "50%",
              }}
            />
          </button>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              paddingLeft: 16,
              borderLeft: "1px solid #E5E7EB",
            }}
          >
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 14, fontWeight: 500, color: darkMode ? "#F9FAFB" : "#111827" }}>
                {displayName}
              </div>
              <div style={{ fontSize: 12, color: darkMode ? "#D1D5DB" : "#6B7280" }}>{userEmail}</div>
            </div>
            <div style={{ position: "relative" }}>
              <div
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  overflow: "hidden",
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "linear-gradient(135deg,#6366F1,#4338CA)",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: 14,
                  cursor: "pointer",
                }}
              >
                {profilePhoto ? (
                  <img
                    src={profilePhoto}
                    alt="profile"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: 'center top',
                    }}
                  />
                ) : (
                  initials
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (!file) return;
                    

                    if (!file.type.startsWith("image/")) {
                    console.error("Only image files allowed");
                    return;
                    }

                    // if (file.size > 2 * 1024 * 1024) {
                    // console.error("Max file size is 2MB");
                    // return;
                    // }
                    handleProfilePhotoUpload(file);
                  }}
                />

                <div
                  ref={profileMenuRef}
                  style={{
                    position: "absolute",
                    top: 45,
                    right: 0,
                    width: 232,
                    background: darkMode ? "#111827" : "#fff",
                    borderRadius: 18,
                    boxShadow: darkMode
                      ? "0 28px 70px rgba(0,0,0,0.35)"
                      : "0 18px 50px rgba(15,23,42,0.15)",
                    border: darkMode ? "1px solid #374151" : "1px solid #E5E7EB",
                    overflow: "hidden",
                    zIndex: 999,
                    opacity: showProfileMenu ? 1 : 0,
                    transform: showProfileMenu ? "translateY(0)" : "translateY(-10px)",
                    pointerEvents: showProfileMenu ? "auto" : "none",
                    transition: "opacity .2s ease, transform .2s ease",
                  }}
                >
                  <div
                    style={{
                      padding: "16px 16px 14px",
                      borderBottom: darkMode ? "1px solid #374151" : "1px solid #F3F4F6",
                      background: darkMode ? "#111827" : "#fff",
                    }}
                  >
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 700,
                        color: darkMode ? "#F9FAFB" : "#111827",
                      }}
                    >
                      {displayName}
                    </div>
                    <div
                      style={{
                        marginTop: 4,
                        fontSize: 12,
                        color: darkMode ? "#9CA3AF" : "#6B7280",
                        lineHeight: 1.4,
                      }}
                    >
                      {userEmail}
                    </div>
                  </div>

                  <button
                    onClick={() => openProfileSection("profile")}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.backgroundColor =
                        darkMode ? "#111827" : "#F8FAFC")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.backgroundColor =
                        darkMode ? "#111827" : "#fff")
                    }
                    style={{
                      width: "100%",
                      padding: "14px 16px",
                      border: "none",
                      background: darkMode ? "#111827" : "#fff",
                      cursor: "pointer",
                      textAlign: "left",
                      fontSize: 14,
                      fontWeight: 600,
                      color: darkMode ? "#F9FAFB" : "#111827",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span>My Profile</span>
                    <span style={{ color: darkMode ? "#9CA3AF" : "#6B7280" }}>→</span>
                  </button>
                  <button
                    onClick={() => openProfileSection("settings")}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.backgroundColor =
                        darkMode ? "#111827" : "#F8FAFC")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.backgroundColor =
                        darkMode ? "#111827" : "#fff")
                    }
                    style={{
                      width: "100%",
                      padding: "14px 16px",
                      border: "none",
                      background: darkMode ? "#111827" : "#fff",
                      cursor: "pointer",
                      textAlign: "left",
                      fontSize: 14,
                      fontWeight: 600,
                      color: darkMode ? "#F9FAFB" : "#111827",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span>Settings</span>
                    <span style={{ color: darkMode ? "#9CA3AF" : "#6B7280" }}>→</span>
                  </button>
                  <button
                    onClick={() => openProfileSection("subscription")}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.backgroundColor =
                        darkMode ? "#111827" : "#F8FAFC")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.backgroundColor =
                        darkMode ? "#111827" : "#fff")
                    }
                    style={{
                      width: "100%",
                      padding: "14px 16px",
                      border: "none",
                      background: darkMode ? "#111827" : "#fff",
                      cursor: "pointer",
                      textAlign: "left",
                      fontSize: 14,
                      fontWeight: 600,
                      color: darkMode ? "#F9FAFB" : "#111827",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span>Subscription</span>
                    <span style={{ color: darkMode ? "#9CA3AF" : "#6B7280" }}>→</span>
                  </button>

                  <div
                    style={{
                      margin: "8px 0",
                      height: 1,
                      backgroundColor: darkMode ? "#374151" : "#F3F4F6",
                    }}
                  />

                  <button
                    onClick={handleLogout}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.backgroundColor =
                        darkMode ? "#111827" : "#F8FAFC")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.backgroundColor =
                        darkMode ? "#111827" : "#fff")
                    }
                    style={{
                      width: "100%",
                      padding: "14px 16px",
                      border: "none",
                      background: darkMode ? "#111827" : "#fff",
                      cursor: "pointer",
                      textAlign: "left",
                      fontSize: 14,
                      fontWeight: 600,
                      color: "#EF4444",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span>Logout</span>
                    <svg
                      style={{ width: 16, height: 16, flexShrink: 0 }}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* ── Sidebar ── */}
      <aside
        style={{
          position: "fixed",
          left: 0,
          top: 64,
          bottom: 0,
          width: 256,
          backgroundColor: darkMode ? "#1F2937" : "#fff",
          borderRight: darkMode ? "1px solid #374151" : "1px solid #E5E7EB",
          overflowY: "auto",
          padding: 16,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <button
          onClick={() => setShowModal(true)}
          style={{
            width: "100%",
            padding: "12px 16px",
            marginBottom: 24,
            background: "linear-gradient(135deg,#4F46E5,#6366F1)",
            color: "#fff",
            fontWeight: 600,
            borderRadius: 8,
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            fontSize: 14,
          }}
        >
          <svg
            style={{ width: 20, height: 20 }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
          New Test
        </button>
        <nav
          style={{ display: "flex", flexDirection: "column", gap: 2, flex: 1 }}
        >
          {NAV_MAIN.map((item) => (
            <NavItem
              key={item.id}
              item={item}
              active={activeNav === item.id}
              onClick={setActiveNav}
              darkMode={darkMode}
            />
          ))}
          <div
            style={{
              padding: "16px 12px 8px",
              fontSize: 11,
              fontWeight: 600,
              color: "#9CA3AF",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            Settings
          </div>
          {NAV_SETTINGS.map((item) => (
            <NavItem
              key={item.id}
              item={item}
              active={activeNav === item.id}
              onClick={setActiveNav}
              darkMode={darkMode}
            />
          ))}
        </nav>
      </aside>

      {/* ── Main ── */}
      <main style={{ marginLeft: 256, marginTop: 64, padding: 32 }}>
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <h1
            style={{
              fontSize: 30,
              fontWeight: 700,
              color: darkMode ? "#F9FAFB" : "#111827",
              margin: "0 0 8px",
            }}
          >
            Dashboard Overview
          </h1>
          <p style={{ fontSize: 15, color: darkMode ? "#D1D5DB" : "#6B7280", margin: 0 }}>
            Monitor your website testing activity and results
          </p>
        </div>

        {/* Run error banner */}
        {runError && (
          <div
            style={{
              marginBottom: 20,
              padding: "12px 16px",
              backgroundColor: darkMode ? "#451A1A" : "#FEF2F2",
              border: darkMode ? "1px solid #7F1D1D" : "1px solid #FECACA",
              borderRadius: 10,
              fontSize: 13,
              color: darkMode ? "#FCA5A5" : "#DC2626",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span>⚠ {runError}</span>
            <button
              onClick={() => setRunError("")}
              style={{
                border: "none",
                background: "none",
                color: darkMode ? "#FCA5A5" : "#DC2626",
                cursor: "pointer",
                fontSize: 16,
              }}
            >
              ×
            </button>
          </div>
        )}

        {showReports && (
          <ReportsPanel
            reports={reports}
            darkMode={darkMode}
            loading={loadingReports}
            error={reportError}
            onOpenReport={(report) =>
              setViewingTest({ id: report.test_id, url: report.url })
            }
          />
        )}

        {!showReports && (
          <>
            {/* ── Stats ── */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
                gap: 24,
                marginBottom: 32,
              }}
            >
              {[
                {
                  icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
                  bg: "#DBEAFE",
                  ic: "#2563EB",
                  badge: total > 0 ? `+${total}` : "0",
                  badgeBg: "#F0FDF4",
                  badgeC: "#16A34A",
                  value: String(total),
                  label: "Total Tests",
                },
                {
                  icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
                  bg: "#DCFCE7",
                  ic: "#16A34A",
                  badge:
                    total > 0 ? `${Math.round((passed / total) * 100)}%` : "0%",
                  badgeBg: "#F0FDF4",
                  badgeC: "#16A34A",
                  value: String(passed),
                  label: "Passed",
                },
                {
                  icon: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z",
                  bg: "#FEF9C3",
                  ic: "#CA8A04",
                  badge: `+${warnings}`,
                  badgeBg: "#FEFCE8",
                  badgeC: "#CA8A04",
                  value: String(warnings),
                  label: "Warnings",
                },
                {
                  icon: "M13 10V3L4 14h7v7l9-11h-7z",
                  bg: "#EEF2FF",
                  ic: "#4F46E5",
                  badge: avgScore ?? "—",
                  badgeBg: "#EEF2FF",
                  badgeC: "#4F46E5",
                  value: avgScore ?? "—",
                  label: "Avg Score",
                },
              ].map((s) => (
                <div
                  key={s.label}
                  style={{
                    backgroundColor: darkMode ? "#1F2937" : "#fff",
                    borderRadius: 12,
                    border: darkMode ? "1px solid #374151" : "1px solid #E5E7EB",
                    padding: 24,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: 16,
                    }}
                  >
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        backgroundColor: s.bg,
                        borderRadius: 8,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <svg
                        style={{ width: 24, height: 24, color: s.ic }}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d={s.icon}
                        />
                      </svg>
                    </div>
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 500,
                        color: s.badgeC,
                        backgroundColor: s.badgeBg,
                        padding: "4px 8px",
                        borderRadius: 6,
                      }}
                    >
                      {s.badge}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: 28,
                      fontWeight: 700,
                      color: darkMode ? "#F9FAFB" : "#111827",
                      marginBottom: 4,
                    }}
                  >
                    {s.value}
                  </div>
                  <div style={{ fontSize: 14, color: darkMode ? "#D1D5DB" : "#6B7280" }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            {/* ── Recent Tests table ── */}
            <div
              style={{
                backgroundColor: darkMode ? "#1F2937" : "#fff",
                borderRadius: 12,
                border: darkMode ? "1px solid #374151" : "1px solid #E5E7EB",
                marginBottom: 32,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  padding: "24px",
                  borderBottom: "1px solid #E5E7EB",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <h2
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: "bisque",
                    margin: 0,
                  }}
                >
                  Recent Tests
                </h2>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  {total > 0 && (
                    <span style={{ fontSize: 13, color: "#9CA3AF" }}>
                      {total} test{total !== 1 ? "s" : ""} total
                    </span>
                  )}
                  <button
                    onClick={() => setShowModal(true)}
                    style={{
                      padding: "7px 14px",
                      borderRadius: 8,
                      fontSize: 13,
                      fontWeight: 600,
                      border: "none",
                      cursor: "pointer",
                      color: "#fff",
                      background: "linear-gradient(135deg,#4F46E5,#6366F1)",
                    }}
                  >
                    + New Test
                  </button>
                </div>
              </div>

              {loadingTests ? (
                <div
                  style={{
                    padding: 48,
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <Spin size={28} />
                </div>
              ) : tests.length === 0 ? (
                <div style={{ padding: "48px 24px", textAlign: "center" }}>
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      backgroundColor: darkMode ? "#1E3A8A" : "#EEF2FF",
                      borderRadius: 12,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 16px",
                    }}
                  >
                    <svg
                      style={{ width: 28, height: 28, color: darkMode ? "#DBEAFE" : "#6366F1" }}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                      />
                    </svg>
                  </div>
                  <h3
                    style={{
                      fontSize: 16,
                      fontWeight: 600,
                      color: darkMode ? "#F9FAFB" : "#111827",
                      margin: "0 0 8px",
                    }}
                  >
                    No tests yet
                  </h3>
                  <p
                    style={{
                      fontSize: 14,
                      color: darkMode ? "#D1D5DB" : "#6B7280",
                      margin: "0 0 20px",
                    }}
                  >
                    Create your first test to start analysing your website
                  </p>
                  <button
                    onClick={() => setShowModal(true)}
                    style={{
                      padding: "10px 24px",
                      borderRadius: 8,
                      fontSize: 14,
                      fontWeight: 600,
                      border: "none",
                      cursor: "pointer",
                      color: "#fff",
                      background: "linear-gradient(135deg,#4F46E5,#6366F1)",
                    }}
                  >
                    Create First Test
                  </button>
                </div>
              ) : (
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead
                      style={{
                        backgroundColor: darkMode ? "#1F2937" : "#F9FAFB",
                        borderBottom: darkMode ? "1px solid #374151" : "1px solid #E5E7EB",
                      }}
                    >
                      <tr>
                        {[
                          "URL",
                          "Test Types",
                          "Status",
                          "Score",
                          "Date",
                          "Actions",
                        ].map((col) => (
                          <th
                            key={col}
                            style={{
                              padding: "12px 24px",
                              textAlign: "left",
                              fontSize: 12,
                              fontWeight: 600,
                              color: "#6B7280",
                              textTransform: "uppercase",
                              letterSpacing: "0.05em",
                            }}
                          >
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {tests.slice(0, 10).map((test, i) => {
                        const isLast = i === Math.min(tests.length, 10) - 1;
                        const isRunning = test.status === "running";
                        const isPending = test.status === "pending";
                        const isDone = test.status === "completed";
                        const isFailed = test.status === "failed";
                        const pct = isRunning
                          ? test.progress
                          : (test.score ?? 0);
                        const barColor = isRunning
                          ? "#3B82F6"
                          : scoreColor(test.score ?? 0);
                        const cfg = parseConfig(test.config || "{}");
                        const typeList =
                          (cfg.test_types || []).map(cap).join(", ") ||
                          "Performance";
                        const canRun = isPending || isFailed;
                        const isQueued = runningIds.has(test.id);
                        return (
                          <tr
                            key={test.id}
                            style={{
                              borderBottom: isLast
                                ? "none"
                                : darkMode ? "1px solid #374151" : "1px solid #F3F4F6",
                            }}
                          >
                            <td style={{ padding: "16px 24px" }}>
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 12,
                                }}
                              >
                                <div
                                  style={{
                                    width: 32,
                                    height: 32,
                                    borderRadius: 6,
                                    flexShrink: 0,
                                    background: getDomainGrad(test.url),
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    color: "#fff",
                                    fontSize: 13,
                                    fontWeight: 700,
                                  }}
                                >
                                  {getInitial(test.url)}
                                </div>
                                <div>
                                  <div
                                    style={{
                                      fontSize: 14,
                                      fontWeight: 500,
                                      color: darkMode ? "#F9FAFB" : "#111827",
                                    }}
                                  >
                                    {getDomain(test.url)}
                                  </div>
                                  <div
                                    style={{
                                      fontSize: 12,
                                      color: "#9CA3AF",
                                      maxWidth: 200,
                                      overflow: "hidden",
                                      textOverflow: "ellipsis",
                                      whiteSpace: "nowrap",
                                    }}
                                  >
                                    {test.url}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td style={{ padding: "16px 24px" }}>
                              <span
                                style={{
                                  fontSize: 12,
                                  color: darkMode ? "#D1D5DB" : "#6B7280",
                                  maxWidth: 140,
                                  display: "block",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                  whiteSpace: "nowrap",
                                }}
                              >
                                {typeList}
                              </span>
                            </td>
                            <td style={{ padding: "16px 24px" }}>
                              <StatusBadge status={test.status} />
                            </td>
                            <td style={{ padding: "16px 24px" }}>
                              {isPending ? (
                                <span
                                  style={{ fontSize: 13, color: "#9CA3AF" }}
                                >
                                  —
                                </span>
                              ) : (
                                <div
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 8,
                                  }}
                                >
                                  <div
                                    style={{
                                      flex: 1,
                                      maxWidth: 120,
                                      backgroundColor: darkMode ? "#374151" : "#E5E7EB",
                                      borderRadius: 9999,
                                      height: 8,
                                    }}
                                  >
                                    <div
                                      style={{
                                        height: 8,
                                        borderRadius: 9999,
                                        width: `${pct}%`,
                                        backgroundColor: barColor,
                                        transition: "width .6s ease",
                                      }}
                                    />
                                  </div>
                                  <span
                                    style={{
                                      fontSize: 13,
                                      fontWeight: 600,
                                      color: isRunning ? "#6B7280" : (darkMode ? "#F9FAFB" : "#111827"),
                                      minWidth: 32,
                                    }}
                                  >
                                    {isRunning
                                      ? `${pct}%`
                                      : test.score !== null
                                        ? test.score
                                        : "—"}
                                  </span>
                                </div>
                              )}
                            </td>
                            <td
                              style={{
                                padding: "16px 24px",
                                fontSize: 14,
                                color: darkMode ? "#D1D5DB" : "#6B7280",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {timeAgo(test.created_at)}
                            </td>
                            <td style={{ padding: "16px 24px" }}>
                              <div
                                style={{
                                  display: "flex",
                                  gap: 8,
                                  alignItems: "center",
                                }}
                              >
                                {/* Run button */}
                                {canRun && (
                                  <button
                                    disabled={isQueued}
                                    onClick={() => handleRun(test.id)}
                                    style={{
                                      display: "inline-flex",
                                      alignItems: "center",
                                      gap: 5,
                                      padding: "5px 12px",
                                      borderRadius: 7,
                                      fontSize: 13,
                                      fontWeight: 600,
                                      border: "none",
                                      cursor: isQueued
                                        ? "not-allowed"
                                        : "pointer",
                                      color: "#fff",
                                      background: isQueued
                                        ? "rgba(99,102,241,.5)"
                                        : "linear-gradient(135deg,#4F46E5,#6366F1)",
                                    }}
                                  >
                                    {isQueued ? (
                                      <>
                                        <Spin size={12} color="#fff" />{" "}
                                        Starting…
                                      </>
                                    ) : (
                                      "▶ Run"
                                    )}
                                  </button>
                                )}
                                {/* Running indicator */}
                                {isRunning && (
                                  <span
                                    style={{
                                      display: "inline-flex",
                                      alignItems: "center",
                                      gap: 5,
                                      fontSize: 13,
                                      color: "#3B82F6",
                                      fontWeight: 500,
                                    }}
                                  >
                                    <Spin size={13} color="#3B82F6" /> Running…
                                  </span>
                                )}
                                {/* View Results button */}
                                {isDone && (
                                  <button
                                    onClick={() => setViewingTest(test)}
                                    style={{
                                      padding: "5px 12px",
                                      borderRadius: 7,
                                      fontSize: 13,
                                      fontWeight: 600,
                                      border: darkMode ? "1.5px solid #3B82F6" : "1.5px solid #6366F1",
                                      cursor: "pointer",
                                      color: darkMode ? "#DBEAFE" : "#4338CA",
                                      background: darkMode ? "#1E3A8A" : "#EEF2FF",
                                    }}
                                  >
                                    Results
                                  </button>
                                )}
                                {/* Failed — can retry */}
                                {isFailed && (
                                  <span
                                    style={{ fontSize: 12, color: darkMode ? "#F87171" : "#EF4444" }}
                                    title={test.error_msg || ""}
                                  >
                                    Failed
                                  </span>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* ── Bottom Grid ── */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 24,
              }}
            >
              {/* Test Types Distribution */}
              <div
                style={{
                  backgroundColor: darkMode ? "#1F2937" : "#fff",
                  borderRadius: 12,
                  border: darkMode ? "1px solid #374151" : "1px solid #E5E7EB",
                  padding: 24,
                }}
              >
                <h3
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: darkMode ? "#F9FAFB" : "#111827",
                    margin: "0 0 16px",
                  }}
                >
                  Test Types Distribution
                </h3>
                {total === 0 ? (
                  <p style={{ fontSize: 14, color: "#9CA3AF", margin: 0 }}>
                    Run your first test to see distribution.
                  </p>
                ) : (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                    }}
                  >
                    {ALL_TEST_TYPES.map((t) => {
                      const count = typeCounts[t],
                        pct = Math.round((count / maxCount) * 100);
                      const colors = {
                        performance: "#3B82F6",
                        security: "#EF4444",
                        accessibility: "#22C55E",
                        scalability: "#A855F7",
                        reliability: "#F97316",
                        stability: "#14B8A6",
                        efficiency: "#EAB308",
                        usability: "#EC4899",
                      };
                      return (
                        <div
                          key={t}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <span
                            style={{
                              fontSize: 13,
                              color: darkMode ? "#D1D5DB" : "#6B7280",
                              minWidth: 100,
                            }}
                          >
                            {cap(t)}
                          </span>
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 8,
                            }}
                          >
                            <div
                              style={{
                                width: 128,
                                backgroundColor: darkMode ? "#374151" : "#E5E7EB",
                                borderRadius: 9999,
                                height: 7,
                              }}
                            >
                              <div
                                style={{
                                  height: 7,
                                  borderRadius: 9999,
                                  width: `${pct}%`,
                                  backgroundColor: colors[t],
                                  transition: "width .6s ease",
                                }}
                              />
                            </div>
                            <span
                              style={{
                                fontSize: 13,
                                fontWeight: 600,
                                color: darkMode ? "#F9FAFB" : "#111827",
                                width: 20,
                                textAlign: "right",
                              }}
                            >
                              {count}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Recent Activity */}
              <div
                style={{
                  backgroundColor: darkMode ? "#1F2937" : "#fff",
                  borderRadius: 12,
                  border: darkMode ? "1px solid #374151" : "1px solid #E5E7EB",
                  padding: 24,
                }}
              >
                <h3
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: darkMode ? "#F9FAFB" : "#111827",
                    margin: "0 0 16px",
                  }}
                >
                  Recent Activity
                </h3>
                {activity.length === 0 ? (
                  <p style={{ fontSize: 14, color: "#9CA3AF", margin: 0 }}>
                    No activity yet. Create a test to get started.
                  </p>
                ) : (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 16,
                    }}
                  >
                    {activity.map((a, i) => (
                      <div
                        key={i}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 12,
                        }}
                      >
                        <div
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            backgroundColor: a.dot,
                            marginTop: 5,
                            flexShrink: 0,
                          }}
                        />
                        <div>
                          <div style={{ fontSize: 14, color: darkMode ? "#F9FAFB" : "#111827" }}>
                            {a.text}
                          </div>
                          <div
                            style={{
                              fontSize: 12,
                              color: "#9CA3AF",
                              marginTop: 2,
                            }}
                          >
                            {a.time}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </main>

      {/* Modals */}
      {showModal && (
        <NewTestModal
          token={token}
          darkMode={darkMode}
          onClose={() => setShowModal(false)}
          onCreated={(t) => {
            setTests((p) => [normalizeTest(t), ...p]);
          }}
        />
      )}
      {viewingTest && (
        <ResultsModal
          test={viewingTest}
          token={token}
          darkMode={darkMode}
          onClose={() => setViewingTest(null)}
        />
      )}

      <style>{`
        @keyframes db-spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
      `}</style>
    </div>
  );
}
