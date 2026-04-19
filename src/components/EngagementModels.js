const startupModels = [
  {
    title: "Project-based testing",
    detail:
      "Fixed-scope engagements (audits, pre-launch validation, compliance certifications) with transparent pricing.",
  },
  {
    title: "QA-as-a-Service",
    detail:
      "Monthly retainer with a dedicated QA pod scaled to your release cadence.",
  },
  {
    title: "On-demand testing sprints",
    detail:
      "Burst capacity for releases, launches, or campaigns.",
  },
];

const enterpriseModels = [
  {
    title: "Managed QA services",
    detail:
      "Full ownership of QA function with dedicated teams, SLAs, and reporting cadence.",
  },
  {
    title: "Staff augmentation",
    detail:
      "Senior testers and automation engineers embedded in your existing teams.",
  },
  {
    title: "Centers of Excellence",
    detail:
      "Co-built QA practices, standards, and tooling rolled out across business units.",
  },
  {
    title: "Compliance and audit support",
    detail:
      "Long-term partnerships for SOC 2, ISO, HIPAA, PCI, and accessibility audits.",
  },
];

function ModelCard({ title, detail }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h4 className="text-base font-bold text-slate-900">{title}</h4>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{detail}</p>
    </article>
  );
}

export default function EngagementModels() {
  return (
    <section id="models" className="mx-auto mt-20 w-full max-w-6xl px-6 md:px-10">
      <div className="rounded-3xl bg-gradient-to-br from-sky-50 to-white p-7 md:p-12">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
          Engagement Models
        </p>
        <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-5xl">
          Flexible Models for Every Team Size
        </h2>

        <div className="mt-10 grid gap-7 md:grid-cols-2">
          <div>
            <h3 className="text-xl font-bold text-slate-900">For Startups and SMBs</h3>
            <div className="mt-4 space-y-4">
              {startupModels.map((item) => (
                <ModelCard key={item.title} title={item.title} detail={item.detail} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-slate-900">For Enterprise</h3>
            <div className="mt-4 space-y-4">
              {enterpriseModels.map((item) => (
                <ModelCard key={item.title} title={item.title} detail={item.detail} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
