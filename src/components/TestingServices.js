import { useState } from "react";

const services = [
  {
    name: "Usability",
    title: "Usability Testing",
    desc: "Find out what frustrates your users — before they leave.",
    content:
      "Our usability testing service combines moderated user sessions, heuristic evaluations, and behavioral analytics to surface the friction points hurting your conversion and retention. We recruit real users from your target demographic, run task-based sessions, and deliver annotated video evidence alongside actionable redesign recommendations.",
    points: [
      "Moderated and unmoderated user testing sessions",
      "Heuristic evaluation against Nielsen's 10 usability principles",
      "Task-completion and System Usability Scale (SUS) scoring",
      "User journey and funnel analysis",
      "A/B and multivariate test execution",
      "Eye-tracking and click-heatmap analysis",
      "Cognitive walkthrough and persona-based testing",
      "Mobile and desktop usability audits",
    ],
    deliverables:
      "Annotated session recordings, prioritized findings report, severity scoring, redesign recommendations, and SUS benchmark scores.",
    bestFor: "Pre-launch validation, conversion optimization, post-redesign verification.",
  },
  {
    name: "Scalability",
    title: "Scalability Testing",
    desc: "Know exactly when — and how — your system will break.",
    content:
      "Scalability testing answers the question every engineering leader dreads: can we handle 10x growth? We design test scenarios that simulate realistic user growth — gradual scaling, sudden spikes, sustained load — and identify the exact tipping points in your architecture.",
    points: [
      "Horizontal and vertical scalability assessments",
      "Load testing with realistic user patterns",
      "Spike, soak, and endurance testing",
      "Database scaling and connection-pool stress testing",
      "Microservices and API scalability validation",
      "Auto-scaling configuration testing (AWS, GCP, Azure, Kubernetes)",
      "Capacity planning and growth modeling",
      "Bottleneck identification across compute, network, and storage layers",
    ],
    deliverables:
      "Scalability benchmark report, breaking-point analysis, infrastructure cost projections at different load levels, and remediation roadmap.",
    bestFor: "Pre-launch readiness, enterprise procurement requirements, capacity planning.",
  },
  {
    name: "Efficiency",
    title: "Efficiency Testing",
    desc: "Identify the silent waste eating your performance and budget.",
    content:
      "Efficiency testing measures how well your software uses what it has — CPU cycles, memory, network bandwidth, cloud spend, developer time. We profile your applications under realistic conditions, identify inefficient queries, redundant calls, over-provisioned resources, and bloated dependencies.",
    points: [
      "Application profiling and resource-utilization analysis",
      "Cloud cost auditing and FinOps assessments",
      "Database query efficiency and N+1 detection",
      "Memory and CPU profiling under load",
      "API call optimization and request consolidation",
      "Build and CI/CD pipeline efficiency audits",
      "Code complexity and technical debt analysis",
      "Algorithmic efficiency review",
    ],
    deliverables:
      "Efficiency scorecard, prioritized optimization backlog with estimated cost savings, before/after benchmarks, and developer-ready fix recommendations.",
    bestFor: "Cost-reduction initiatives, performance plateaus, pre-funding-round audits.",
  },
  {
    name: "Reliability",
    title: "Reliability Testing",
    desc: "Prove your software stays up — even when things go wrong.",
    content:
      "Reliability testing validates that your software performs consistently under both normal and adverse conditions. We run failure-injection tests, simulate hardware and network failures, and verify that your fault-tolerance, retry logic, and recovery mechanisms actually work the way your architects designed them to.",
    points: [
      "Chaos engineering and failure-mode testing",
      "Mean Time Between Failures (MTBF) analysis",
      "Failover and disaster recovery validation",
      "Backup and restore testing",
      "Network partition and latency simulation",
      "Dependency-failure testing (third-party APIs, databases, queues)",
      "SLA / SLO / SLI verification and monitoring",
      "Long-haul reliability and uptime testing",
    ],
    deliverables:
      "Reliability scorecard, failure-mode catalog, recovery-time measurements, SLA compliance report, and incident-response gap analysis.",
    bestFor: "Mission-critical systems, SLA-bound enterprise contracts, post-incident validation.",
  },
  {
    name: "Performance",
    title: "Performance Testing",
    desc: "Measure speed where it matters — and make it faster.",
    content:
      "Performance testing is our most-requested service, and for good reason: speed directly drives revenue, retention, and SEO rankings. We test every layer of your stack — front-end rendering, API latency, database throughput, network round-trips — using industry-standard tools and real-world scenarios.",
    points: [
      "Front-end performance audits (Core Web Vitals: LCP, FID, CLS, INP)",
      "Load testing with JMeter, k6, Locust, and Gatling",
      "Stress and spike testing",
      "API and microservice latency benchmarking",
      "Database performance and query profiling",
      "Mobile-app performance testing (iOS and Android)",
      "Browser and device performance comparison",
      "Real User Monitoring (RUM) and synthetic monitoring setup",
      "CDN and caching effectiveness analysis",
    ],
    deliverables:
      "Performance test report with p50/p95/p99 metrics, Core Web Vitals scorecard, bottleneck analysis, and prioritized optimization plan.",
    bestFor: "E-commerce sites, SaaS platforms, mobile apps, anything where speed equals money.",
  },
  {
    name: "Accessibility",
    title: "Accessibility Testing",
    desc: "Compliance, inclusion, and reach — verified by certified experts.",
    content:
      "Accessibility testing is no longer optional. Lawsuits are rising, regulations are tightening, and 1 in 4 adults has a disability that affects how they use software. Our IAAP-certified accessibility specialists audit your product against every major standard and deliver a remediation roadmap.",
    points: [
      "WCAG 2.2 Level A, AA, and AAA conformance audits",
      "ADA, Section 508, EN 301 549, and AODA compliance reviews",
      "Screen-reader testing (NVDA, JAWS, VoiceOver, TalkBack)",
      "Keyboard navigation and focus-management testing",
      "Color contrast, typography, and visual accessibility checks",
      "Cognitive accessibility evaluation",
      "Mobile accessibility testing (iOS and Android)",
      "VPAT and Accessibility Conformance Report (ACR) generation",
      "Ongoing accessibility monitoring and regression testing",
    ],
    deliverables:
      "Detailed conformance report, prioritized remediation roadmap, VPAT 2.4 documentation, screen-reader test recordings, and accessibility statement template.",
    bestFor: "Public sector contracts, enterprise procurement, B2C platforms, ADA risk reduction.",
  },
  {
    name: "Security",
    title: "Security Testing",
    desc: "Find vulnerabilities before attackers do.",
    content:
      "Our security testing service combines automated scanning with manual penetration testing performed by certified ethical hackers (CEH, OSCP). We test your applications, APIs, infrastructure, and authentication systems against the OWASP Top 10, SANS 25, and the latest CVE database.",
    points: [
      "Web application penetration testing",
      "Mobile app penetration testing (iOS and Android)",
      "API security testing (REST, GraphQL, gRPC)",
      "Network and infrastructure penetration testing",
      "OWASP Top 10 and SANS 25 vulnerability assessments",
      "Authentication, authorization, and session-management testing",
      "Cloud security testing (AWS, GCP, Azure)",
      "Static (SAST) and dynamic (DAST) application security testing",
      "Compliance testing: SOC 2, ISO 27001, HIPAA, PCI DSS, GDPR",
      "Social engineering and phishing simulations",
    ],
    deliverables:
      "Executive risk summary, technical vulnerability report (CVSS-scored), proof-of-concept exploits, remediation guidance, and retest verification.",
    bestFor: "Pre-launch security clearance, compliance audits, post-breach validation, enterprise procurement.",
  },
  {
    name: "Stability",
    title: "Stability Testing",
    desc: "Catch the crashes, leaks, and regressions before your users do.",
    content:
      "Stability testing is the discipline of making sure your software doesn't degrade over time, across releases, or under sustained use. We run long-duration soak tests, regression suites, memory profilers, and crash analytics to surface the slow leaks and flaky behaviors that traditional QA misses.",
    points: [
      "Regression test suite design, execution, and automation",
      "Soak testing and long-duration stability runs (24h, 72h, 7-day cycles)",
      "Memory leak detection and profiling",
      "Crash analytics setup and root-cause analysis",
      "Cross-browser and cross-device compatibility testing",
      "Cross-platform testing (iOS, Android, Web, Desktop)",
      "Deployment and rollback testing",
      "Smoke and sanity testing automation",
      "Test automation framework development (Selenium, Cypress, Playwright, Appium)",
      "CI/CD test integration",
    ],
    deliverables:
      "Stability test report, regression coverage matrix, crash-trend analysis, automation framework, and CI/CD-integrated test suites.",
    bestFor: "High-frequency release teams, post-merger product consolidation, multi-platform products.",
  },
];

const chipGradients = [
  "from-violet-500 to-purple-600",
  "from-blue-500 to-indigo-600",
  "from-cyan-500 to-blue-600",
  "from-emerald-500 to-teal-600",
  "from-orange-500 to-amber-600",
  "from-rose-500 to-pink-600",
  "from-red-500 to-orange-600",
  "from-teal-500 to-cyan-600",
];

export default function ServicesChips() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="w-full px-6 py-20 md:px-10" style={{ background: "#0a0a12" }}>
      <div className="mx-auto max-w-6xl">

        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-400">Service Matrix</p>
          <h2 className="mt-3 text-3xl font-bold text-white md:text-5xl">
            Our Eight Testing Services
          </h2>
          <p className="mt-4 text-slate-400">
            Deep testing across every dimension that impacts your product.
          </p>
        </div>

        {/* Color-coded service chips */}
        <div className="mt-10 flex gap-2.5 overflow-x-auto pb-2">
          {services.map((service, index) => (
            <button
              key={index}
              onClick={() => setActive(index)}
              className={`whitespace-nowrap rounded-full px-5 py-2 text-sm font-medium transition-all duration-200 ${
                active === index
                  ? `bg-gradient-to-r ${chipGradients[index]} text-white shadow-lg`
                  : "border border-slate-700/80 bg-slate-800/40 text-slate-400 hover:border-indigo-500/40 hover:text-white"
              }`}
            >
              {service.name}
            </button>
          ))}
        </div>

        {/* Service detail panel */}
        <div
          className="mt-10 rounded-3xl p-6 md:p-10"
          style={{
            background: "rgba(10, 10, 20, 0.7)",
            border: "1px solid rgba(99, 102, 241, 0.18)",
          }}
        >
          <span
            className={`inline-block rounded-lg px-3 py-1 text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r ${chipGradients[active]} mb-5`}
          >
            {services[active].name}
          </span>

          <h3 className="text-2xl font-bold text-white md:text-3xl">
            {services[active].title}
          </h3>
          <p className="mt-3 text-lg text-slate-300">{services[active].desc}</p>
          <p className="mt-6 max-w-2xl leading-relaxed text-slate-400">
            {services[active].content}
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {services[active].points.map((point, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-xl border border-slate-700/50 bg-slate-800/30 p-4 transition hover:border-indigo-500/30"
              >
                <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                <p className="text-sm text-slate-300">{point}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-700/50 bg-slate-800/25 p-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-indigo-400">Deliverables</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {services[active].deliverables}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-700/50 bg-slate-800/25 p-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-indigo-400">Best For</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {services[active].bestFor}
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
