export const servicesData = [
  {
    slug: "web-crawling",
    number: "01",
    icon: "Globe",
    chipClass: "from-blue-500 to-cyan-500",
    glowColor: "rgba(59,130,246,0.15)",
    title: "Web Crawling",
    tagline: "Automated discovery of your entire application",
    shortDesc:
      "Automated crawling and discovery of web application elements and workflows.",
    description:
      "Our AI-powered web crawler intelligently maps every corner of your application — pages, forms, buttons, APIs, and user flows — before a single test is written. By building a complete structural model of your product, we ensure nothing goes undiscovered and no functionality is left untested.",
    capabilities: [
      "Full-depth page discovery and sitemap generation",
      "Dynamic content and SPA (Single Page Application) support",
      "Form field and input element detection",
      "API endpoint discovery and cataloguing",
      "User flow and navigation path mapping",
      "Authentication-aware crawling of login-protected routes",
      "JavaScript-rendered content handling",
      "Cross-domain and subdomain crawling",
    ],
    benefits: [
      {
        title: "Complete Coverage",
        desc: "Never miss a page or feature — the crawler maps your entire application automatically.",
      },
      {
        title: "Zero Manual Setup",
        desc: "No manual configuration needed. The AI figures out your app's structure on its own.",
      },
      {
        title: "Always Up to Date",
        desc: "Re-crawl on every release to catch new pages and changed workflows instantly.",
      },
    ],
    deliverables:
      "Application structure map, discovered URLs and endpoints, element catalogue, and navigation flow diagrams.",
  },
  {
    slug: "test-scenario-generation",
    number: "02",
    icon: "Sparkles",
    chipClass: "from-violet-500 to-purple-600",
    glowColor: "rgba(139,92,246,0.15)",
    title: "Test Scenario Generation",
    tagline: "AI-driven scenarios that think like a real user",
    shortDesc:
      "AI-driven generation of comprehensive test scenarios based on application analysis.",
    description:
      "Once the application is mapped, our AI analyzes every user journey and generates exhaustive test scenarios — covering happy paths, edge cases, boundary conditions, and failure modes. We don't just test what's obvious; we test what's easy to overlook.",
    capabilities: [
      "Happy-path and critical-journey scenario generation",
      "Edge case and boundary condition identification",
      "Negative testing and error-handling scenarios",
      "Business-logic scenario coverage from user stories",
      "Cross-flow dependency scenario mapping",
      "Role-based and permission-level scenario variants",
      "Data-driven scenario generation from real inputs",
      "Regression scenario identification from change diff",
    ],
    benefits: [
      {
        title: "Exhaustive by Default",
        desc: "AI generates more scenarios in minutes than a QA team would produce in days.",
      },
      {
        title: "Business-Logic Aware",
        desc: "Scenarios reflect actual user intent and business rules — not just UI interactions.",
      },
      {
        title: "Continuously Evolving",
        desc: "Scenarios update automatically as your application changes between releases.",
      },
    ],
    deliverables:
      "Prioritized scenario catalogue, coverage matrix, edge-case inventory, and traceability links to requirements.",
  },
  {
    slug: "test-case-generation",
    number: "03",
    icon: "FileCode",
    chipClass: "from-indigo-500 to-blue-600",
    glowColor: "rgba(99,102,241,0.15)",
    title: "Test Case Generation",
    tagline: "Detailed, executable test cases — generated automatically",
    shortDesc:
      "Automated creation of detailed test cases covering all identified scenarios.",
    description:
      "For every scenario, our AI generates fully structured test cases with step-by-step instructions, expected results, preconditions, and test data. Every case is written to be immediately executable — by a human tester or an automated agent.",
    capabilities: [
      "Structured test case authoring with preconditions and steps",
      "Expected result and acceptance criteria definition",
      "Test data generation for each case",
      "Parameterized cases for data-driven testing",
      "Priority and severity tagging per case",
      "Traceability links to requirements and scenarios",
      "Exportable to TestRail, Jira, Zephyr, and qTest",
      "Version control and diff tracking across releases",
    ],
    benefits: [
      {
        title: "Immediately Executable",
        desc: "Cases are structured and ready to run — no editing or rewriting required.",
      },
      {
        title: "Consistent Quality",
        desc: "Every case follows the same format and depth, regardless of who generated it.",
      },
      {
        title: "Full Traceability",
        desc: "Each test case links back to its scenario, requirement, and business objective.",
      },
    ],
    deliverables:
      "Complete test case library, test data sets, coverage mapping, and export-ready formats for your test management tool.",
  },
  {
    slug: "multi-type-testing",
    number: "04",
    icon: "Layers",
    chipClass: "from-orange-500 to-amber-500",
    glowColor: "rgba(245,158,11,0.12)",
    title: "Multi-Type Testing",
    tagline: "Eight testing disciplines. One unified platform.",
    shortDesc:
      "Execution of 8 different types of testing across every quality dimension.",
    description:
      "Quality is multi-dimensional. UserPass executes eight distinct testing disciplines in a single integrated platform — so you get a complete picture of your product's health rather than a narrow slice. Each type targets a specific quality dimension that matters to your users, your team, and your compliance requirements.",
    testingTypes: [
      {
        name: "Functional Testing",
        desc: "Validates that every feature works exactly as specified and user expectations are met.",
        icon: "CheckSquare",
        color: "text-blue-400 bg-blue-500/10 border-blue-500/20",
      },
      {
        name: "Regression Testing",
        desc: "Ensures new changes don't break existing functionality across your entire codebase.",
        icon: "RefreshCw",
        color: "text-violet-400 bg-violet-500/10 border-violet-500/20",
      },
      {
        name: "Performance Testing",
        desc: "Measures speed, throughput, and stability under realistic and peak load conditions.",
        icon: "Gauge",
        color: "text-orange-400 bg-orange-500/10 border-orange-500/20",
      },
      {
        name: "Security Testing",
        desc: "Identifies vulnerabilities, misconfigurations, and attack vectors before they're exploited.",
        icon: "ShieldAlert",
        color: "text-red-400 bg-red-500/10 border-red-500/20",
      },
      {
        name: "Usability Testing",
        desc: "Evaluates the user experience, navigation flow, and friction points that hurt conversion.",
        icon: "MousePointerClick",
        color: "text-pink-400 bg-pink-500/10 border-pink-500/20",
      },
      {
        name: "Compatibility Testing",
        desc: "Verifies consistent behavior across browsers, devices, operating systems, and screen sizes.",
        icon: "Monitor",
        color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
      },
      {
        name: "Integration Testing",
        desc: "Tests how your services, APIs, and third-party integrations communicate and behave together.",
        icon: "GitMerge",
        color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
      },
      {
        name: "Accessibility Testing",
        desc: "Validates WCAG 2.2 compliance so your product works for every user, including those with disabilities.",
        icon: "Accessibility",
        color: "text-green-400 bg-green-500/10 border-green-500/20",
      },
    ],
    capabilities: [
      "Unified execution across all 8 testing types from one dashboard",
      "Configurable testing mix based on risk and priority",
      "Parallel test execution for faster turnaround",
      "Cross-type result correlation and root cause linking",
      "Compliance-mapped testing for WCAG, OWASP, SOC 2, and HIPAA",
      "Continuous integration across all test types in your CI/CD pipeline",
    ],
    benefits: [
      {
        title: "One Platform, Full Coverage",
        desc: "No need to stitch together multiple tools — all 8 testing types run from a single platform.",
      },
      {
        title: "Prioritized by Risk",
        desc: "Configure which testing types get the most coverage based on your product's risk profile.",
      },
      {
        title: "Unified Reporting",
        desc: "All results from all testing types feed into a single report for a complete quality picture.",
      },
    ],
    deliverables:
      "Cross-type test report, compliance coverage matrix, unified defect log, and per-type scorecards.",
  },
  {
    slug: "ai-agent-testing",
    number: "05",
    icon: "Bot",
    chipClass: "from-emerald-500 to-teal-600",
    glowColor: "rgba(16,185,129,0.12)",
    title: "AI Agent Testing",
    tagline: "Autonomous agents that test like an expert QA engineer",
    shortDesc:
      "Intelligent AI-powered test agents that autonomously execute test cases.",
    description:
      "UserPass deploys intelligent AI agents that don't just run scripts — they reason, adapt, and explore. Each agent understands the context of what it's testing, handles unexpected UI states, and makes decisions the way a skilled QA engineer would. The result: far broader coverage with far less maintenance.",
    capabilities: [
      "Autonomous test case execution without manual scripting",
      "Self-healing agents that adapt to UI changes automatically",
      "Context-aware decision-making during test execution",
      "Visual and functional validation in parallel",
      "Exploratory testing beyond predefined test cases",
      "Multi-agent parallel execution for maximum throughput",
      "Real-time status monitoring and agent activity logs",
      "Intelligent failure triage and root-cause suggestion",
    ],
    benefits: [
      {
        title: "Self-Healing Tests",
        desc: "Agents adapt to UI changes automatically — no more brittle selectors breaking your pipeline.",
      },
      {
        title: "Exploratory Coverage",
        desc: "Agents go beyond the test cases and explore edge paths that humans and scripts miss.",
      },
      {
        title: "Scales Instantly",
        desc: "Spin up hundreds of parallel agents for release crunch — no infrastructure overhead.",
      },
    ],
    deliverables:
      "Agent execution logs, discovered defects, exploratory session recordings, and self-healing change report.",
  },
  {
    slug: "test-case-execution",
    number: "06",
    icon: "PlayCircle",
    chipClass: "from-green-500 to-emerald-600",
    glowColor: "rgba(34,197,94,0.12)",
    title: "Test Case Execution",
    tagline: "Automated execution with real-time monitoring",
    shortDesc:
      "Automated execution of all generated test cases with real-time monitoring.",
    description:
      "Every generated test case is executed automatically — at scale, on schedule, or triggered by your CI/CD pipeline. Real-time dashboards show pass/fail status as tests run, with instant alerts on failures and detailed reproduction steps for every defect found.",
    capabilities: [
      "Scheduled and on-demand test execution",
      "CI/CD pipeline integration (GitHub Actions, Jenkins, GitLab CI, Azure DevOps)",
      "Real-time pass/fail monitoring dashboard",
      "Parallel execution across multiple environments",
      "Environment-specific configuration (staging, QA, production)",
      "Retry logic and flakiness detection",
      "Screenshot and video capture on failure",
      "Instant failure alerts via Slack, email, and webhook",
    ],
    benefits: [
      {
        title: "Always Running",
        desc: "Tests execute on every commit, every night, or on demand — you choose the cadence.",
      },
      {
        title: "Zero Waiting",
        desc: "Parallel execution means a full test suite completes in minutes, not hours.",
      },
      {
        title: "Instant Feedback",
        desc: "Developers get pass/fail results before they merge — not after they deploy.",
      },
    ],
    deliverables:
      "Execution summary report, per-test pass/fail results, failure screenshots and videos, and CI/CD integration configuration.",
  },
  {
    slug: "report-generation",
    number: "07",
    icon: "FileBarChart",
    chipClass: "from-yellow-500 to-orange-500",
    glowColor: "rgba(234,179,8,0.12)",
    title: "Detailed Report Generation",
    tagline: "Reports that executives read and engineers act on",
    shortDesc:
      "Comprehensive test reports with metrics, pass/fail status, and insights.",
    description:
      "Every test run produces a structured report tailored to its audience — an executive summary for leadership with risk-level scoring, and a detailed technical report for engineers with reproduction steps, root-cause analysis, and severity-prioritized fixes.",
    capabilities: [
      "Executive summary with risk scores and business impact",
      "Detailed technical defect report with CVSS/severity scoring",
      "Trend analysis across releases and test runs",
      "Coverage metrics: test coverage, scenario coverage, code coverage",
      "Pass/fail breakdown by module, feature, and test type",
      "SLA and compliance mapping for SOC 2, WCAG, OWASP",
      "Automated report delivery via email and Slack",
      "Export in PDF, HTML, CSV, and JSON formats",
    ],
    benefits: [
      {
        title: "Dual Audience",
        desc: "One report that speaks to both the board room and the engineering room without compromise.",
      },
      {
        title: "Actionable by Default",
        desc: "Every defect comes with reproduction steps and a recommended fix — not just a flag.",
      },
      {
        title: "Trend Visibility",
        desc: "See quality trending up or down across releases before it becomes a problem.",
      },
    ],
    deliverables:
      "Executive risk summary, detailed technical report, trend charts, compliance coverage report, and automated delivery to your team.",
  },
  {
    slug: "report-analysis",
    number: "08",
    icon: "BarChart3",
    chipClass: "from-pink-500 to-rose-600",
    glowColor: "rgba(236,72,153,0.12)",
    title: "Report Viewing & Analysis",
    tagline: "Interactive dashboards that turn test data into decisions",
    shortDesc:
      "Interactive dashboards for viewing and analyzing test results in detail.",
    description:
      "Beyond static reports, UserPass provides interactive dashboards where teams can drill into test results, filter by module or test type, compare runs side by side, and track quality KPIs over time. Data becomes decisions — not documents.",
    capabilities: [
      "Interactive test result explorer with drill-down views",
      "Module-level and feature-level filtering",
      "Release-over-release comparison and diff view",
      "Quality KPI trending (pass rate, defect density, coverage)",
      "Team-level and sprint-level quality insights",
      "Defect clustering and root-cause pattern detection",
      "Custom dashboard configuration per team or stakeholder",
      "API access to raw result data for custom BI integrations",
    ],
    benefits: [
      {
        title: "Self-Serve Insights",
        desc: "Any team member can explore results without needing a QA engineer to interpret them.",
      },
      {
        title: "Historical Intelligence",
        desc: "Compare today's quality against last sprint, last quarter, or last year instantly.",
      },
      {
        title: "Integrated Everywhere",
        desc: "Push quality data to Jira, Confluence, Slack, or any BI tool via our API.",
      },
    ],
    deliverables:
      "Persistent interactive dashboard, quality KPI history, defect trend analysis, and API credentials for data export.",
  },
];
