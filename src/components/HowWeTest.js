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
    desc: "Selenium, Cypress, Playwright, Appium, REST Assured, and custom frameworks - built for maintainability, not just coverage numbers.",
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
    desc: "Embedded QA from requirements onward - catching defects when they cost the least to fix.",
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
    <section id="method" className="mx-auto mt-20 w-full max-w-6xl px-6 pb-8 md:px-10">
      <div className="section-card rounded-3xl p-7 md:p-12">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Execution Model</p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-5xl">
            How We Test
          </h2>
          <p className="mt-4 text-slate-600">
            We adapt our methodology to your team's maturity, release cadence, and budget - startup or enterprise.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          {methods.map((m, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                active === i
                  ? "bg-slate-900 text-white shadow-md"
                  : "border border-slate-300 bg-white text-slate-600 hover:border-slate-500"
              }`}
            >
              {m.name}
            </button>
          ))}
        </div>

        <div className="mt-12 grid items-start gap-10 md:grid-cols-[0.95fr_1.05fr]">
          <div className="relative border-l border-slate-300 pl-6">
            <div className="space-y-9">
            {methods.map((m, i) => (
              <div key={i} className="relative">
                <div
                  className={`absolute -left-[31px] top-1 h-5 w-5 rounded-full border-2 ${
                    active === i
                      ? "border-slate-900 bg-slate-900"
                      : "border-slate-300 bg-white"
                  }`}
                ></div>

                <p
                  className={`text-sm ${
                    active === i
                      ? "font-bold text-slate-900"
                      : "text-slate-500"
                  }`}
                >
                  {m.title}
                </p>
              </div>
            ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all md:p-9">
            <h3 className="text-2xl font-bold text-slate-900 md:text-3xl">
              {methods[active].title}
            </h3>

            <p className="mt-3 text-lg text-slate-600">
              {methods[active].desc}
            </p>

            <p className="mt-6 leading-relaxed text-slate-600">
              {methods[active].details}
            </p>

            <div className="mt-8 rounded-xl border border-sky-100 bg-sky-50 p-5 text-sm text-slate-700">
              Designed to integrate seamlessly with your existing workflows and scale as your team grows.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}