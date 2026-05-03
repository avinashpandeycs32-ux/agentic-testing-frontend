import { useState } from "react";

const methods = [
  {
    name: "Manual",
    title: "Manual Testing",
    desc: "Exploratory, scripted, and ad-hoc testing performed by experienced QA engineers who think like users and adversaries.",
    details:
      "Manual testing helps uncover contextual issues, edge flows, and human-factors risk that automation can miss. We blend exploratory depth with reproducible scripted execution.",
  },
  {
    name: "Automated",
    title: "Automated Testing",
    desc: "Selenium, Cypress, Playwright, Appium, REST Assured, and custom frameworks — built for maintainability, not just coverage numbers.",
    details:
      "Our automation architecture favors long-term reliability, clean abstractions, and maintainable CI execution for fast-moving engineering teams.",
  },
  {
    name: "Continuous",
    title: "Continuous Testing",
    desc: "Tests integrated directly into your CI/CD pipeline so every commit is validated before it reaches production.",
    details:
      "We integrate testing into Jenkins, GitHub Actions, GitLab CI, CircleCI, and Azure DevOps with clear quality gates and release visibility.",
  },
  {
    name: "Shift-Left",
    title: "Shift-Left Testing",
    desc: "Embedded QA from requirements onward — catching defects when they cost the least to fix.",
    details:
      "Shift-left collaboration ensures quality signals appear before implementation bottlenecks and before expensive late-cycle fixes.",
  },
  {
    name: "Risk-Based",
    title: "Risk-Based Testing",
    desc: "For enterprise clients with massive test surfaces, we prioritize coverage by business risk, not just code coverage.",
    details:
      "Risk-driven prioritization focuses effort on revenue-critical journeys, security boundaries, compliance exposure, and operational reliability.",
  },
];

export default function HowWeTest() {
  const [active, setActive] = useState(0);

  return (
    <section id="method" className="w-full bg-white px-6 py-20 md:px-10">
      <div className="mx-auto max-w-6xl">

        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">Execution Model</p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-5xl">How We Test</h2>
          <p className="mt-4 text-slate-600">
            We adapt our methodology to your team's maturity, release cadence, and budget — startup or enterprise.
          </p>
        </div>

        {/* Method chips */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {methods.map((m, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-200 ${
                active === i
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                  : "border border-slate-300 bg-white text-slate-600 hover:border-indigo-300 hover:text-indigo-600"
              }`}
            >
              {m.name}
            </button>
          ))}
        </div>

        {/* Timeline + detail panel */}
        <div className="mt-12 grid items-start gap-10 md:grid-cols-[0.9fr_1.1fr]">

          {/* Timeline */}
          <div className="relative border-l border-slate-200 pl-6">
            <div className="space-y-8">
              {methods.map((m, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className="relative block w-full text-left"
                >
                  <div
                    className={`absolute -left-[31px] top-1 h-5 w-5 rounded-full border-2 transition-all duration-300 ${
                      active === i
                        ? "border-indigo-500 bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.4)]"
                        : "border-slate-300 bg-white"
                    }`}
                  />
                  <p
                    className={`text-sm transition-all duration-200 ${
                      active === i ? "font-bold text-slate-900" : "text-slate-400 hover:text-slate-600"
                    }`}
                  >
                    {m.title}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Detail card */}
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-7 shadow-sm md:p-9">
            <h3 className="text-2xl font-bold text-slate-900 md:text-3xl">
              {methods[active].title}
            </h3>
            <p className="mt-3 text-lg text-slate-700">{methods[active].desc}</p>
            <p className="mt-6 leading-relaxed text-slate-600">{methods[active].details}</p>
            <div className="mt-8 rounded-xl border border-indigo-100 bg-indigo-50 p-5 text-sm text-indigo-700">
              Designed to integrate seamlessly with your existing workflows and scale as your team grows.
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
