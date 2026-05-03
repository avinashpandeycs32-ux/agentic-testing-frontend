import { useState } from "react";
import { useNavigate } from "react-router-dom";
import titleLogo from "./assets/title-logo.png";

export default function ComingSoon() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleNotify(e) {
    e.preventDefault();
    if (email.trim()) {
      window.location.href = `mailto:sales@userpass.in?subject=Notify Me — UserPass Portal Launch&body=Please notify me when the UserPass login portal launches.%0A%0AEmail: ${encodeURIComponent(email)}`;
      setSubmitted(true);
    }
  }

  return (
    <div
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
      style={{ background: "#0a0a12" }}
    >
      {/* Glow orbs */}
      <div
        className="pointer-events-none absolute rounded-full"
        style={{
          width: "700px",
          height: "500px",
          background: "radial-gradient(circle, #6366f1, transparent 70%)",
          top: "-120px",
          left: "50%",
          transform: "translateX(-50%)",
          filter: "blur(80px)",
          opacity: 0.14,
        }}
      />
      <div
        className="pointer-events-none absolute rounded-full"
        style={{
          width: "350px",
          height: "350px",
          background: "radial-gradient(circle, #8b5cf6, transparent 70%)",
          bottom: "0",
          right: "8%",
          filter: "blur(80px)",
          opacity: 0.1,
        }}
      />
      <div
        className="pointer-events-none absolute rounded-full"
        style={{
          width: "280px",
          height: "280px",
          background: "radial-gradient(circle, #f59e0b, transparent 70%)",
          bottom: "15%",
          left: "6%",
          filter: "blur(80px)",
          opacity: 0.06,
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex max-w-xl flex-col items-center">

        {/* Logo */}
        <img
          src={titleLogo}
          alt="UserPass"
          className="mb-8 h-16 w-16 rounded-2xl bg-white object-contain p-2 shadow-xl"
        />

        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-300">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
          Login Portal — In Development
        </div>

        {/* Headline */}
        <h1 className="text-5xl font-bold leading-tight text-white md:text-6xl">
          Coming
          <br />
          <span
            style={{
              background: "linear-gradient(135deg, #818cf8, #a78bfa, #c084fc)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Soon
          </span>
        </h1>

        <p className="mt-5 text-base leading-relaxed text-slate-400">
          We're building something exceptional. The UserPass client portal is on its way —
          sign up to be the first to know when it launches.
        </p>

        {/* Email notify form */}
        <form onSubmit={handleNotify} className="mt-8 w-full">
          {!submitted ? (
            <div
              className="flex w-full items-center rounded-2xl p-2"
              style={{
                background: "rgba(14, 14, 26, 0.9)",
                border: "1px solid rgba(99, 102, 241, 0.25)",
                boxShadow: "0 0 0 1px rgba(99,102,241,0.08), 0 20px 50px rgba(0,0,0,0.4)",
              }}
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your work email..."
                className="flex-1 bg-transparent px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none"
              />
              <button
                type="submit"
                className="rounded-xl px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap"
                style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
              >
                Notify Me →
              </button>
            </div>
          ) : (
            <div
              className="flex items-center justify-center gap-2 rounded-2xl py-4 text-sm font-semibold text-emerald-400"
              style={{
                background: "rgba(16, 185, 129, 0.08)",
                border: "1px solid rgba(16, 185, 129, 0.2)",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              You're on the list — we'll reach out at {email}
            </div>
          )}
        </form>

        {/* Back to home */}
        <button
          onClick={() => navigate("/")}
          className="mt-8 flex items-center gap-2 text-sm font-semibold text-slate-400 transition hover:text-white"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Back to Home
        </button>

        {/* Trust badges */}
        <div className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600">
          {["SOC 2 Type II", "ISO 27001", "ISTQB Certified", "CEH/OSCP Engineers"].map((b) => (
            <span key={b} className="flex items-center gap-1.5">
              <span className="text-indigo-600">✓</span> {b}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
