import { useNavigate } from "react-router-dom";
import {
  Globe, Sparkles, FileCode, Layers, Bot,
  PlayCircle, FileBarChart, BarChart3, ArrowRight,
} from "lucide-react";
import { servicesData } from "../data/servicesData";

const iconMap = {
  Globe, Sparkles, FileCode, Layers, Bot,
  PlayCircle, FileBarChart, BarChart3,
};

export default function OurServices() {
  const navigate = useNavigate();

  return (
    <section id="services" className="w-full px-6 py-20 md:px-10" style={{ background: "#0a0a12" }}>
      <div className="mx-auto max-w-6xl">

        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-400">
            What We Do
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white md:text-5xl">
            Our Services
          </h2>
          <p className="mt-4 text-slate-400">
            Comprehensive AI-powered testing solutions — from initial discovery through
            execution to interactive analysis.
          </p>
        </div>

        {/* Service cards grid */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {servicesData.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <button
                key={service.slug}
                onClick={() => navigate(`/services/${service.slug}`)}
                className="group glow-card flex flex-col rounded-2xl p-5 text-left transition-all duration-200"
              >
                {/* Number + icon row */}
                <div className="mb-4 flex items-center justify-between">
                  <span
                    className={`inline-block rounded-lg px-2.5 py-1 text-xs font-bold text-white bg-gradient-to-r ${service.chipClass}`}
                  >
                    {service.number}
                  </span>
                  <div
                    className="grid h-9 w-9 place-items-center rounded-lg"
                    style={{
                      background: service.glowColor,
                      border: "1px solid rgba(255,255,255,0.06)",
                    }}
                  >
                    {Icon && <Icon size={16} className="text-slate-300" strokeWidth={1.75} />}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-white leading-snug">
                  {service.title}
                </h3>

                {/* Short desc */}
                <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-500">
                  {service.shortDesc}
                </p>

                {/* Arrow */}
                <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-indigo-400 transition-all group-hover:gap-2">
                  Explore
                  <ArrowRight size={13} strokeWidth={2.5} />
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
}
