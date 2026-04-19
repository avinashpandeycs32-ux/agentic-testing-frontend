export default function FinalCTA() {
  return (
    <section className="mx-auto mt-20 w-full max-w-6xl px-6 md:px-10">
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-sky-900 p-7 text-white md:p-12">
        <h2 className="text-3xl font-bold leading-tight md:text-5xl">
          Stop guessing what's broken. Start knowing.
        </h2>
        <p className="mt-5 max-w-3xl leading-relaxed text-slate-200">
          Whether you're a startup preparing for a make-or-break launch or an enterprise managing thousands of test cases, UserPass gives you the testing depth and speed your business needs. Let's start with a conversation about what's keeping you up at night.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <button className="rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-100">
            Book a Free Consultation
          </button>
          <button className="rounded-full border border-white/50 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10">
            Request Our Service Brochure
          </button>
          <button className="rounded-full border border-white/50 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10">
            Talk to a QA Specialist
          </button>
        </div>

        <p className="mt-8 border-t border-white/20 pt-5 text-xs leading-relaxed tracking-wide text-slate-300">
          SOC 2 Type II Certified | ISO 27001 | IAAP-Certified Accessibility Team | CEH/OSCP Security Engineers | ISTQB-Certified QA
        </p>
      </div>
    </section>
  );
}
