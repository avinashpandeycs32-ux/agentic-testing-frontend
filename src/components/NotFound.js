import { useNavigate } from "react-router-dom";
import titleLogo from "./assets/title-logo.png";

const quickLinks = [
  { label: "Why UserPass", href: "/#value" },
  { label: "Testing Services", href: "/#services" },
  { label: "Methodology", href: "/#method" },
  { label: "Engagement Models", href: "/#models" },
  { label: "FAQ", href: "/#faq" },
];

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
      style={{ background: "#0a0a12" }}
    >
      {/* Glow orbs */}
      <div
        className="pointer-events-none absolute rounded-full"
        style={{
          width: "600px",
          height: "400px",
          background: "radial-gradient(circle, #6366f1, transparent 70%)",
          top: "-80px",
          left: "50%",
          transform: "translateX(-50%)",
          filter: "blur(80px)",
          opacity: 0.12,
        }}
      />
      <div
        className="pointer-events-none absolute rounded-full"
        style={{
          width: "300px",
          height: "300px",
          background: "radial-gradient(circle, #f59e0b, transparent 70%)",
          bottom: "10%",
          left: "5%",
          filter: "blur(80px)",
          opacity: 0.07,
        }}
      />
      <div
        className="pointer-events-none absolute rounded-full"
        style={{
          width: "300px",
          height: "300px",
          background: "radial-gradient(circle, #8b5cf6, transparent 70%)",
          bottom: "5%",
          right: "5%",
          filter: "blur(80px)",
          opacity: 0.1,
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex max-w-lg flex-col items-center">

        {/* Logo */}
        <img
          src={titleLogo}
          alt="UserPass"
          className="mb-10 h-14 w-14 cursor-pointer rounded-2xl bg-white object-contain p-1.5 shadow-xl transition hover:opacity-80"
          onClick={() => navigate("/")}
        />

        {/* 404 number */}
        <p
          className="text-[120px] font-extrabold leading-none md:text-[160px]"
          style={{
            background: "linear-gradient(135deg, #818cf8, #a78bfa, #c084fc)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            opacity: 0.9,
          }}
        >
          404
        </p>

        {/* Headline */}
        <h1 className="mt-2 text-2xl font-bold text-white md:text-3xl">
          Page Not Found
        </h1>

        <p className="mt-4 text-base leading-relaxed text-slate-400">
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back on track.
        </p>

        {/* CTA */}
        <button
          onClick={() => navigate("/")}
          className="mt-8 rounded-full px-7 py-3 text-sm font-bold text-white transition hover:opacity-90"
          style={{
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            boxShadow: "0 8px 28px rgba(99,102,241,0.3)",
          }}
        >
          ← Back to Home
        </button>

        {/* Quick links */}
        <div className="mt-12 w-full">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-slate-600">
            Quick Links
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {quickLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="rounded-full border border-slate-700/80 bg-slate-800/40 px-4 py-2 text-xs font-medium text-slate-400 transition hover:border-indigo-500/50 hover:text-white"
              >
                {label}
              </a>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
