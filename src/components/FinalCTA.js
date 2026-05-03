const EMAIL = "sales@userpass.in";

export default function FinalCTA() {
  return (
    <section
      className="relative w-full overflow-hidden px-6 py-20 md:px-10"
      style={{
        background: "linear-gradient(135deg, #1e1b4b 0%, #2e1065 40%, #1e1b4b 100%)",
      }}
    >
      {/* Ambient glow orbs */}
      <div
        className="absolute right-0 top-0 h-72 w-72 rounded-full opacity-25"
        style={{
          background: "radial-gradient(circle, #818cf8, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 h-56 w-56 rounded-full opacity-15"
        style={{
          background: "radial-gradient(circle, #a78bfa, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-300">Get Started</p>
        <h2 className="mt-3 text-3xl font-bold leading-tight text-white md:text-5xl">
          Stop guessing what's broken.
          <br />
          <span className="text-indigo-300">Start knowing.</span>
        </h2>
        <p className="mt-5 max-w-2xl leading-relaxed text-indigo-100/75">
          Whether you're a startup preparing for a make-or-break launch or an enterprise managing
          thousands of test cases, UserPass gives you the testing depth and speed your business needs.
          Let's start with a conversation about what's keeping you up at night.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`mailto:${EMAIL}?subject=Free Consultation Request`}
            className="rounded-full bg-white px-7 py-3 text-sm font-bold text-slate-900 transition hover:bg-indigo-50 hover:shadow-xl"
          >
            Book a Free Consultation
          </a>
          <a
            href={`mailto:${EMAIL}?subject=Service Brochure Request`}
            className="rounded-full border border-white/25 bg-white/10 px-7 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
          >
            Request Our Service Brochure
          </a>
          <a
            href={`mailto:${EMAIL}?subject=Talk to a QA Specialist`}
            className="rounded-full border border-white/25 bg-white/10 px-7 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
          >
            Talk to a QA Specialist
          </a>
        </div>

        <p className="mt-8 border-t border-white/10 pt-5 text-xs leading-relaxed tracking-wide text-indigo-200/50">
          SOC 2 Type II Certified · ISO 27001 · IAAP-Certified Accessibility Team · CEH/OSCP Security Engineers · ISTQB-Certified QA
        </p>
      </div>
    </section>
  );
}
