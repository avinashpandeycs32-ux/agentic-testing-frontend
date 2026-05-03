import { useParams, useNavigate } from "react-router-dom";
import {
  Globe, Sparkles, FileCode, Layers, Bot, PlayCircle, FileBarChart, BarChart3,
  CheckSquare, RefreshCw, Gauge, ShieldAlert, MousePointerClick, Monitor,
  GitMerge, Accessibility, ArrowLeft, ArrowRight, CheckCircle,
} from "lucide-react";
import { servicesData } from "../data/servicesData";

const iconMap = {
  Globe, Sparkles, FileCode, Layers, Bot, PlayCircle, FileBarChart, BarChart3,
  CheckSquare, RefreshCw, Gauge, ShieldAlert, MousePointerClick, Monitor,
  GitMerge, Accessibility,
};

export default function ServicePage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    navigate("/404-not-found");
    return null;
  }

  const Icon = iconMap[service.icon];
  const otherServices = servicesData.filter((s) => s.slug !== slug);

  return (
    <div style={{ background: "#0a0a12", minHeight: "100vh" }}>

      {/* ── Hero ─────────────────────────────────────────── */}
      <div className="relative overflow-hidden px-6 pb-16 pt-12 md:px-10">

        {/* Glow */}
        <div
          className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 rounded-full"
          style={{
            width: "700px",
            height: "350px",
            background: `radial-gradient(ellipse, ${service.glowColor.replace("0.15", "0.35")}, transparent 70%)`,
            filter: "blur(60px)",
          }}
        />

        <div className="relative mx-auto max-w-6xl">

          {/* Back button */}
          <button
            onClick={() => navigate("/")}
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-white"
          >
            <ArrowLeft size={15} strokeWidth={2} />
            Back to Home
          </button>

          {/* Number badge + icon */}
          <div className="flex items-center gap-4">
            <span
              className={`inline-block rounded-xl px-4 py-1.5 text-sm font-bold text-white bg-gradient-to-r ${service.chipClass}`}
            >
              {service.number}
            </span>
            <div
              className="grid h-12 w-12 place-items-center rounded-xl"
              style={{
                background: service.glowColor,
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {Icon && <Icon size={22} className="text-white" strokeWidth={1.75} />}
            </div>
          </div>

          {/* Title */}
          <h1 className="mt-5 text-4xl font-bold text-white md:text-6xl">
            {service.title}
          </h1>

          {/* Tagline */}
          <p className="mt-3 text-lg font-medium text-slate-400">{service.tagline}</p>

          {/* Description */}
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400">
            {service.description}
          </p>
        </div>
      </div>

      {/* ── Main content ─────────────────────────────────── */}
      <div className="px-6 md:px-10">
        <div className="mx-auto max-w-6xl">

          {/* Multi-Type Testing: show the 8 sub-types */}
          {service.testingTypes && (
            <div className="mb-16">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-indigo-400">
                8 Testing Disciplines
              </p>
              <h2 className="mb-8 text-2xl font-bold text-white md:text-3xl">
                Every Quality Dimension, Covered
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {service.testingTypes.map((type) => {
                  const TypeIcon = iconMap[type.icon];
                  return (
                    <div
                      key={type.name}
                      className={`rounded-2xl border p-5 ${type.color}`}
                    >
                      {TypeIcon && (
                        <TypeIcon size={20} strokeWidth={1.75} className="mb-3" />
                      )}
                      <h3 className="text-sm font-bold text-white">{type.name}</h3>
                      <p className="mt-2 text-xs leading-relaxed opacity-75">{type.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Two-column: Capabilities + Benefits */}
          <div className="grid gap-10 pb-16 md:grid-cols-[1.1fr_0.9fr]">

            {/* Capabilities */}
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-indigo-400">
                Capabilities
              </p>
              <h2 className="mb-6 text-2xl font-bold text-white md:text-3xl">
                What's Included
              </h2>
              <ul className="space-y-3">
                {service.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-3 rounded-xl border border-slate-700/50 bg-slate-800/30 p-4"
                  >
                    <CheckCircle
                      size={16}
                      className="mt-0.5 shrink-0 text-indigo-400"
                      strokeWidth={2}
                    />
                    <span className="text-sm text-slate-300">{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefits + Deliverables */}
            <div className="flex flex-col gap-6">
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-indigo-400">
                  Benefits
                </p>
                <h2 className="mb-6 text-2xl font-bold text-white md:text-3xl">
                  Why It Matters
                </h2>
                <div className="space-y-4">
                  {service.benefits.map((b) => (
                    <div
                      key={b.title}
                      className="rounded-2xl border border-slate-700/50 bg-slate-800/30 p-5"
                    >
                      <h4 className="text-sm font-bold text-white">{b.title}</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{b.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deliverables */}
              <div
                className="rounded-2xl p-5"
                style={{
                  background: "rgba(99,102,241,0.07)",
                  border: "1px solid rgba(99,102,241,0.2)",
                }}
              >
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-indigo-400">
                  Deliverables
                </p>
                <p className="text-sm leading-relaxed text-slate-300">{service.deliverables}</p>
              </div>
            </div>

          </div>

          {/* Other Services */}
          <div className="border-t border-slate-800/60 pb-10 pt-10">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-slate-600">
              Explore Other Services
            </p>
            <div className="flex flex-wrap gap-2">
              {otherServices.map((s) => {
                const OtherIcon = iconMap[s.icon];
                return (
                  <button
                    key={s.slug}
                    onClick={() => navigate(`/services/${s.slug}`)}
                    className="group flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-800/40 px-4 py-2 text-xs font-medium text-slate-400 transition hover:border-indigo-500/50 hover:text-white"
                  >
                    {OtherIcon && <OtherIcon size={12} strokeWidth={2} />}
                    {s.title}
                    <ArrowRight size={11} className="opacity-0 transition group-hover:opacity-100" />
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </div>

      {/* ── CTA ──────────────────────────────────────────── */}
      <div className="px-6 pb-20 md:px-10">
        <div
          className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl p-8 md:p-12"
          style={{
            background: "linear-gradient(135deg, #1e1b4b 0%, #2e1065 40%, #1e1b4b 100%)",
            border: "1px solid rgba(139,92,246,0.25)",
          }}
        >
          <div
            className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full opacity-20"
            style={{
              background: "radial-gradient(circle, #818cf8, transparent 70%)",
              filter: "blur(50px)",
            }}
          />
          <div className="relative">
            <h2 className="text-2xl font-bold text-white md:text-4xl">
              Ready to get started with<br />{service.title}?
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-indigo-100/70">
              Let's talk about your application and run a complimentary audit — no commitment required.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="mailto:sales@userpass.in?subject=Free Consultation Request"
                className="rounded-full bg-white px-6 py-2.5 text-sm font-bold text-slate-900 transition hover:bg-indigo-50"
              >
                Book a Free Consultation
              </a>
              <button
                onClick={() => navigate("/")}
                className="rounded-full border border-white/25 bg-white/10 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-white/20"
              >
                View All Services
              </button>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
