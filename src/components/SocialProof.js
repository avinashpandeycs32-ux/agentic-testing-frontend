const stats = [
  { value: "200+", label: "Products Tested", sub: "SaaS, FinTech, HealthTech, e-commerce, public sector" },
  { value: "15K+", label: "Critical Bugs Found", sub: "Before reaching production" },
  { value: "99.99%", label: "Post-Launch Uptime", sub: "Average for managed clients" },
  { value: "47%", label: "Performance Lift", sub: "Average after optimization audits" },
  { value: "100%", label: "WCAG 2.2 AA", sub: "Compliance on accessibility engagements" },
];

const testimonials = [
  {
    quote:
      "UserPass found 23 critical security issues our internal team missed — including one that would have failed our SOC 2 audit. Worth every dollar.",
    by: "VP of Engineering",
    company: "B2B SaaS (Series C)",
  },
  {
    quote:
      "We needed enterprise-grade QA without enterprise hiring timelines. UserPass was up and running with our team in under two weeks.",
    by: "CTO",
    company: "FinTech startup",
  },
  {
    quote:
      "Their accessibility audit gave us a clear path to ADA compliance. We closed two government contracts on the strength of their VPAT alone.",
    by: "Director of Product",
    company: "GovTech firm",
  },
];

export default function SocialProof() {
  return (
    <section className="w-full px-6 py-20 md:px-10" style={{ background: "#0a0a12" }}>
      <div className="mx-auto max-w-6xl">

        <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-400">Results</p>
        <h2 className="mt-3 text-3xl font-bold text-white md:text-5xl">Numbers That Tell the Story</h2>

        {/* Large stat numbers */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
          {stats.map((s) => (
            <div key={s.value} className="glow-card rounded-2xl p-5 text-center">
              <p className="gradient-text text-3xl font-extrabold md:text-4xl">{s.value}</p>
              <p className="mt-1.5 text-sm font-bold text-white">{s.label}</p>
              <p className="mt-1 text-xs leading-snug text-slate-500">{s.sub}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {testimonials.map((item) => (
            <blockquote key={item.by} className="glow-card flex flex-col rounded-2xl p-6">
              <div className="mb-3 text-3xl font-serif leading-none text-indigo-400">"</div>
              <p className="flex-1 text-sm leading-relaxed text-slate-300">{item.quote}</p>
              <footer className="mt-5 border-t border-slate-700/50 pt-4">
                <p className="text-xs font-bold text-white">{item.by}</p>
                <p className="mt-0.5 text-xs text-slate-500">{item.company}</p>
              </footer>
            </blockquote>
          ))}
        </div>

      </div>
    </section>
  );
}
