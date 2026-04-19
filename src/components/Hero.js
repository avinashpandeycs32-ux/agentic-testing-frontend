export default function Hero() {
  return (
    <section id="hero" className="mx-auto mt-10 grid w-full max-w-6xl gap-8 px-6 md:mt-16 md:grid-cols-[1.1fr_0.9fr] md:px-10">
      <div className="hero-fade-in max-w-2xl">
        <p className="inline-flex rounded-full bg-sky-100 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-sky-800">
          Enterprise-grade QA Partner
        </p>
        <h1 className="mt-6 text-4xl font-bold leading-tight text-slate-900 md:text-6xl">
          Test Smarter. Ship Stronger. Sleep Better.
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
          UserPass is a full-spectrum QA and software testing partner. We validate your software across eight critical quality dimensions - usability, scalability, efficiency, reliability, performance, accessibility, security, and stability - so every release ships with confidence.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <button className="rounded-full bg-slate-900 px-7 py-3 text-sm font-bold text-white transition hover:bg-slate-700">
            Request a Free Test Audit
          </button>
          <button className="rounded-full border border-slate-300 px-7 py-3 text-sm font-bold text-slate-700 transition hover:border-slate-400 hover:bg-white">
            Explore Our Testing Services
          </button>
        </div>

        <p className="mt-7 max-w-xl text-sm leading-relaxed text-slate-500">
          From Series A startups to Fortune 500 enterprises - 200+ teams trust UserPass to catch what their developers can't.
        </p>

        <div className="hero-fade-in-delay mt-8 grid max-w-lg grid-cols-3 gap-3">
          <div className="section-card rounded-2xl px-4 py-4 text-center">
            <p className="text-2xl font-bold text-slate-900">200+</p>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Teams</p>
          </div>
          <div className="section-card rounded-2xl px-4 py-4 text-center">
            <p className="text-2xl font-bold text-slate-900">8</p>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Dimensions</p>
          </div>
          <div className="section-card rounded-2xl px-4 py-4 text-center">
            <p className="text-2xl font-bold text-slate-900">24h</p>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">First Findings</p>
          </div>
        </div>
      </div>

      <div className="hero-fade-in-delay section-card rounded-3xl p-6 md:p-8">
        <div className="rounded-2xl bg-slate-900 p-6 text-white">
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.16em] text-slate-300">Release Readiness</p>
            <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-semibold text-emerald-300">Healthy</span>
          </div>
          <p className="mt-6 text-5xl font-bold">94%</p>
          <p className="mt-1 text-sm text-slate-300">Quality confidence score</p>
        </div>

        <div className="mt-5 space-y-3">
          {["Security", "Performance", "Accessibility"].map((item, index) => (
            <div key={item} className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="mb-2 flex items-center justify-between text-sm">
                <p className="font-semibold text-slate-700">{item}</p>
                <p className="font-semibold text-slate-500">{92 - index * 4}%</p>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-300" style={{ width: `${92 - index * 4}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}