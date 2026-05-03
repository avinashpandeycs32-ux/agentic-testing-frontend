export default function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center overflow-hidden px-6 py-28 text-center">

      {/* Glow orbs */}
      <div
        className="glow-orb animate-pulse-glow"
        style={{
          width: "700px", height: "500px",
          background: "radial-gradient(circle, #6366f1, transparent 70%)",
          top: "-120px", left: "50%", transform: "translateX(-50%)",
        }}
      />
      <div
        className="glow-orb animate-pulse-glow"
        style={{
          width: "350px", height: "350px",
          background: "radial-gradient(circle, #8b5cf6, transparent 70%)",
          bottom: "-40px", right: "5%", animationDelay: "2s",
        }}
      />
      <div
        className="glow-orb animate-pulse-glow"
        style={{
          width: "280px", height: "280px",
          background: "radial-gradient(circle, #f59e0b, transparent 70%)",
          bottom: "10%", left: "5%", opacity: "0.07", animationDelay: "1s",
        }}
      />

      {/* Headline */}
      <h1 className="hero-fade-in relative max-w-4xl text-5xl font-bold leading-[1.1] text-white md:text-7xl">
        Test Smarter.<br />
        <span className="gradient-text">Ship Stronger.</span><br />
        Sleep Better.
      </h1>

      {/* Subtext */}
      <p className="hero-fade-in-delay relative mt-7 max-w-xl text-lg leading-relaxed text-slate-400">
        UserPass tests across{" "}
        <span className="font-semibold text-white">8 critical quality dimensions</span>{" "}
        so your team ships with confidence — not anxiety.
      </p>

      {/* URL input CTA */}
      <div
        className="hero-fade-in-delay relative mt-10 flex w-full max-w-xl items-center rounded-2xl p-2"
        style={{
          background: "rgba(14,14,26,0.9)",
          border: "1px solid rgba(99,102,241,0.25)",
          boxShadow: "0 0 0 1px rgba(99,102,241,0.08), 0 24px 60px rgba(0,0,0,0.5)",
        }}
      >
        <input
          type="text"
          placeholder="Enter your URL to get started..."
          className="flex-1 bg-transparent px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none"
        />
        <button className="btn-primary flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold whitespace-nowrap">
          Analyze →
        </button>
      </div>

      {/* Trust badges */}
      <div className="hero-fade-in-delay-2 relative mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
        {["SOC 2 Type II", "ISO 27001", "WCAG 2.2 AA", "CEH/OSCP Engineers", "ISTQB Certified"].map((badge) => (
          <span key={badge} className="flex items-center gap-1.5">
            <span className="text-indigo-500">✓</span>
            {badge}
          </span>
        ))}
      </div>

    </section>
  );
}
