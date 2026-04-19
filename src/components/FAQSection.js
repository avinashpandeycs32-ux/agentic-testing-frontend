const faqs = [
  {
    q: "How quickly can you start?",
    a: "Most engagements kick off within 5-10 business days. Urgent security or compliance work can begin in 48 hours.",
  },
  {
    q: "Do you work with our existing QA team or replace it?",
    a: "Both. We embed alongside your team, augment specific skills (security, accessibility, performance), or run as a fully outsourced QA function - whichever fits.",
  },
  {
    q: "What does a typical engagement cost?",
    a: "Audits start at $5,000 for focused scope. QA-as-a-Service retainers start at $8,000/month. Enterprise managed services are scoped individually. We always provide fixed-fee options with no surprise billing.",
  },
  {
    q: "Can you support agile / DevOps release cycles?",
    a: "Yes - most of our clients ship daily or weekly. We integrate testing directly into your CI/CD pipeline and provide same-day feedback on releases.",
  },
  {
    q: "Do you sign NDAs and offer data isolation?",
    a: "Always. We are SOC 2 Type II certified, and enterprise clients can request dedicated teams, isolated environments, and on-shore-only resourcing.",
  },
  {
    q: "What industries do you specialize in?",
    a: "SaaS, FinTech, HealthTech, e-commerce, EdTech, GovTech, and regulated enterprise. We have deep expertise with HIPAA, PCI DSS, SOC 2, GDPR, and accessibility regulations.",
  },
  {
    q: "Do you offer a free assessment?",
    a: "Yes. Our complimentary test audit covers a high-level review of one or two quality dimensions of your choosing, delivered within five business days.",
  },
];

export default function FAQSection() {
  return (
    <section id="faq" className="mx-auto mt-20 w-full max-w-6xl px-6 md:px-10">
      <div className="section-card rounded-3xl p-7 md:p-12">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">FAQ</p>
        <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-5xl">Questions We Get All the Time</h2>

        <div className="mt-8 space-y-4">
          {faqs.map((item) => (
            <article key={item.q} className="rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="text-base font-bold text-slate-900">{item.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.a}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
