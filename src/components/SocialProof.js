const metrics = [
  "200+ products tested across SaaS, FinTech, HealthTech, e-commerce, and public sector",
  "15,000+ critical bugs found before production",
  "99.99% average post-launch uptime for managed clients",
  "47% average performance improvement after our optimization audits",
  "100% WCAG 2.2 AA compliance achieved on accessibility engagements",
];

const testimonials = [
  {
    quote:
      "UserPass found 23 critical security issues our internal team missed - including one that would have failed our SOC 2 audit. Worth every dollar.",
    by: "VP of Engineering, B2B SaaS (Series C)",
  },
  {
    quote:
      "We needed enterprise-grade QA without enterprise hiring timelines. UserPass was up and running with our team in under two weeks.",
    by: "CTO, FinTech startup",
  },
  {
    quote:
      "Their accessibility audit gave us a clear path to ADA compliance. We closed two government contracts on the strength of their VPAT alone.",
    by: "Director of Product, GovTech firm",
  },
];

export default function SocialProof() {
  return (
    <section className="mx-auto mt-20 w-full max-w-6xl px-6 md:px-10">
      <div className="rounded-3xl bg-slate-900 p-7 text-white md:p-12">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-300">Social Proof</p>
        <h2 className="mt-3 text-3xl font-bold md:text-5xl">Numbers That Tell the Story</h2>

        <div className="mt-8 grid gap-3">
          {metrics.map((item) => (
            <p key={item} className="rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-3 text-sm text-slate-200">
              {item}
            </p>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {testimonials.map((item) => (
            <blockquote key={item.by} className="rounded-2xl border border-slate-700 bg-slate-800/50 p-5">
              <p className="text-sm leading-relaxed text-slate-100">"{item.quote}"</p>
              <footer className="mt-4 text-xs font-semibold text-slate-300">- {item.by}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
