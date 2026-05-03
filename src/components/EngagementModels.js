import { Package, RefreshCw, Rocket, Building2, Users, Award, ShieldCheck } from "lucide-react";

const startupModels = [
  {
    Icon: Package,
    title: "Project-based testing",
    detail:
      "Fixed-scope engagements (audits, pre-launch validation, compliance certifications) with transparent pricing.",
  },
  {
    Icon: RefreshCw,
    title: "QA-as-a-Service",
    detail: "Monthly retainer with a dedicated QA pod scaled to your release cadence.",
  },
  {
    Icon: Rocket,
    title: "On-demand testing sprints",
    detail: "Burst capacity for releases, launches, or campaigns.",
  },
];

const enterpriseModels = [
  {
    Icon: Building2,
    title: "Managed QA services",
    detail:
      "Full ownership of QA function with dedicated teams, SLAs, and reporting cadence.",
  },
  {
    Icon: Users,
    title: "Staff augmentation",
    detail: "Senior testers and automation engineers embedded in your existing teams.",
  },
  {
    Icon: Award,
    title: "Centers of Excellence",
    detail:
      "Co-built QA practices, standards, and tooling rolled out across business units.",
  },
  {
    Icon: ShieldCheck,
    title: "Compliance and audit support",
    detail:
      "Long-term partnerships for SOC 2, ISO, HIPAA, PCI, and accessibility audits.",
  },
];

function ModelCard({ Icon, title, detail }) {
  return (
    <article className="glow-card rounded-2xl p-5">
      <div
        className="mb-4 grid h-10 w-10 place-items-center rounded-lg"
        style={{
          background: "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.15))",
          border: "1px solid rgba(99,102,241,0.2)",
        }}
      >
        <Icon size={18} className="text-indigo-400" strokeWidth={1.75} />
      </div>
      <h4 className="text-base font-bold text-white">{title}</h4>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">{detail}</p>
    </article>
  );
}

export default function EngagementModels() {
  return (
    <section id="models" className="w-full px-6 py-20 md:px-10" style={{ background: "#0a0a12" }}>
      <div className="mx-auto max-w-6xl">

        <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-400">
          Engagement Models
        </p>
        <h2 className="mt-3 text-3xl font-bold text-white md:text-5xl">
          Flexible Models for Every Team Size
        </h2>

        <div className="mt-10 grid gap-8 md:grid-cols-2">

          <div>
            <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-white">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ background: "linear-gradient(135deg, #818cf8, #a78bfa)" }}
              />
              For Startups &amp; SMBs
            </h3>
            <div className="space-y-4">
              {startupModels.map((item) => (
                <ModelCard key={item.title} {...item} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-white">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ background: "linear-gradient(135deg, #a78bfa, #c084fc)" }}
              />
              For Enterprise
            </h3>
            <div className="space-y-4">
              {enterpriseModels.map((item) => (
                <ModelCard key={item.title} {...item} />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
