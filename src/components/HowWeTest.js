import { useState } from "react";

const methods = [
  {
    name: "Manual",
    title: "Manual Testing",
    desc: "Exploratory, scripted, and adversarial testing by experienced QA engineers.",
    details:
      "Our QA engineers think like real users and attackers — uncovering edge cases automated scripts often miss. We combine structured test cases with exploratory sessions to surface unexpected issues.",
  },
  {
    name: "Automated",
    title: "Automated Testing",
    desc: "Built for maintainability, not just coverage numbers.",
    details:
      "We design scalable automation frameworks using Selenium, Cypress, Playwright, Appium, and REST Assured — ensuring long-term reliability instead of brittle scripts.",
  },
  {
    name: "Continuous",
    title: "Continuous Testing",
    desc: "Testing integrated into every commit and deployment.",
    details:
      "We embed tests into CI/CD pipelines like Jenkins, GitHub Actions, GitLab CI, CircleCI, and Azure DevOps — so every build is validated before production.",
  },
  {
    name: "Shift-Left",
    title: "Shift-Left Testing",
    desc: "Catch defects when they are cheapest to fix.",
    details:
      "We integrate QA from the requirements phase — reviewing specs, test planning early, and preventing defects instead of detecting them late.",
  },
  {
    name: "Risk-Based",
    title: "Risk-Based Testing",
    desc: "Prioritize testing based on business impact.",
    details:
      "For large systems, we focus on what matters most — critical flows, revenue-impacting features, and high-risk components.",
  },
];

export default function HowWeTest() {
  const [active, setActive] = useState(0);

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-4xl font-semibold text-gray-900">
            How We Test
          </h2>
          <p className="mt-4 text-gray-600">
            We adapt our methodology to your team's maturity, release cadence, and budget — startup or enterprise.
          </p>
        </div>

        {/* Chips */}
        <div className="mt-10 flex justify-center flex-wrap gap-3">
          {methods.map((m, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                active === i
                  ? "bg-black text-white shadow-md"
                  : "bg-white border text-gray-600 hover:bg-gray-100"
              }`}
            >
              {m.name}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="mt-14 grid md:grid-cols-2 gap-12 items-start">

          {/* LEFT - Timeline */}
          <div className="relative border-l border-gray-300 pl-6 space-y-10">
            
            {methods.map((m, i) => (
              <div key={i} className="relative">
                
                {/* Dot */}
                <div
                  className={`absolute -left-[11px] top-1 w-5 h-5 rounded-full border-2 ${
                    active === i
                      ? "bg-black border-black"
                      : "bg-white border-gray-300"
                  }`}
                ></div>

                <p
                  className={`text-sm ${
                    active === i
                      ? "text-black font-medium"
                      : "text-gray-500"
                  }`}
                >
                  {m.title}
                </p>
              </div>
            ))}
          </div>

          {/* RIGHT - Active Content */}
          <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm transition-all">
            
            <h3 className="text-2xl font-semibold text-gray-900">
              {methods[active].title}
            </h3>

            <p className="mt-3 text-gray-600 text-lg">
              {methods[active].desc}
            </p>

            <p className="mt-6 text-gray-600 leading-relaxed">
              {methods[active].details}
            </p>

            {/* Highlight Box */}
            <div className="mt-8 p-5 rounded-xl bg-gray-50 border text-sm text-gray-700">
              Designed to integrate seamlessly with your existing workflows and scale as your team grows.
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}