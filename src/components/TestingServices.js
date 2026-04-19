import { useState } from "react";

const services = [
  {
    name: "Usability",
    title: "Usability Testing",
    desc: "Find out what frustrates your users — before they leave.",
    content:
      "We run real user sessions, heuristic audits, and behavioral analysis to uncover friction affecting conversion.",
    points: [
      "User testing (moderated/unmoderated)",
      "SUS scoring & journey analysis",
      "Heatmaps & A/B testing",
      "Mobile & desktop audits",
    ],
  },
  {
    name: "Scalability",
    title: "Scalability Testing",
    desc: "Know exactly when — and how — your system will break.",
    content:
      "We simulate growth scenarios to identify bottlenecks before they impact users.",
    points: [
      "Load & spike testing",
      "Database stress testing",
      "API scalability",
      "Auto-scaling validation",
    ],
  },
  {
    name: "Efficiency",
    title: "Efficiency Testing",
    desc: "Identify hidden waste in performance and cost.",
    content:
      "We uncover inefficient queries, wasted resources, and unnecessary cloud spend.",
    points: [
      "App profiling",
      "Cloud cost audit",
      "API optimization",
      "CI/CD efficiency",
    ],
  },
  {
    name: "Reliability",
    title: "Reliability Testing",
    desc: "Ensure your system survives failures.",
    content:
      "We simulate failures and validate fault tolerance and recovery.",
    points: ["Chaos testing", "Failover", "Recovery validation"],
  },
  {
    name: "Performance",
    title: "Performance Testing",
    desc: "Measure speed where it matters.",
    content:
      "We benchmark frontend, backend, APIs, and database performance.",
    points: ["Core Web Vitals", "Load testing", "API latency"],
  },
  {
    name: "Accessibility",
    title: "Accessibility Testing",
    desc: "Make your product usable for everyone.",
    content:
      "We ensure compliance with WCAG and global accessibility standards.",
    points: ["WCAG audits", "Screen readers", "Keyboard nav"],
  },
  {
    name: "Security",
    title: "Security Testing",
    desc: "Find vulnerabilities before attackers do.",
    content:
      "We perform pentesting and vulnerability assessments.",
    points: ["OWASP testing", "API security", "Cloud security"],
  },
  {
    name: "Stability",
    title: "Stability Testing",
    desc: "Catch crashes and regressions early.",
    content:
      "We ensure stability across releases and long usage cycles.",
    points: ["Regression testing", "Soak testing", "Crash analysis"],
  },
];

export default function ServicesChips() {
  const [active, setActive] = useState(0);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-4xl font-semibold text-gray-900">
            Our Eight Testing Services
          </h2>
          <p className="mt-4 text-gray-600">
            Deep testing across every dimension that impacts your product.
          </p>
        </div>

        {/* Chips */}
        <div className="mt-10 flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {services.map((service, index) => (
            <button
              key={index}
              onClick={() => setActive(index)}
              className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-all ${
                active === index
                  ? "bg-black text-white shadow-md"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {service.name}
            </button>
          ))}
        </div>

        {/* Content Panel */}
        <div className="mt-12 bg-gray-50 border border-gray-200 rounded-3xl p-10 transition-all">

          <h3 className="text-2xl font-semibold text-gray-900">
            {services[active].title}
          </h3>

          <p className="mt-3 text-gray-600 text-lg">
            {services[active].desc}
          </p>

          <p className="mt-6 text-gray-600 leading-relaxed max-w-2xl">
            {services[active].content}
          </p>

          {/* Points */}
          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            {services[active].points.map((point, i) => (
              <div
                key={i}
                className="flex items-start gap-3 bg-white p-4 rounded-xl border"
              >
                <div className="w-2 h-2 mt-2 bg-black rounded-full"></div>
                <p className="text-sm text-gray-700">{point}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}