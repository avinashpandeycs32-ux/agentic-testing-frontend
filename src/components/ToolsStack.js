const toolGroups = [
  {
    category: "Test Automation",
    color: "text-violet-700 border-violet-300 bg-violet-50",
    tools: "Selenium, Cypress, Playwright, Appium, TestCafe, WebdriverIO, Robot Framework",
  },
  {
    category: "Performance",
    color: "text-orange-700 border-orange-300 bg-orange-50",
    tools: "JMeter, k6, Gatling, LoadRunner, Locust, BlazeMeter",
  },
  {
    category: "Security",
    color: "text-red-700 border-red-300 bg-red-50",
    tools: "Burp Suite, OWASP ZAP, Metasploit, Nessus, Acunetix, Nuclei",
  },
  {
    category: "Accessibility",
    color: "text-green-700 border-green-300 bg-green-50",
    tools: "axe DevTools, WAVE, Lighthouse, NVDA, JAWS, VoiceOver",
  },
  {
    category: "Mobile",
    color: "text-blue-700 border-blue-300 bg-blue-50",
    tools: "Appium, Espresso, XCUITest, BrowserStack, Sauce Labs",
  },
  {
    category: "API Testing",
    color: "text-cyan-700 border-cyan-300 bg-cyan-50",
    tools: "Postman, REST Assured, SoapUI, Karate",
  },
  {
    category: "CI/CD",
    color: "text-yellow-700 border-yellow-300 bg-yellow-50",
    tools: "Jenkins, GitHub Actions, GitLab CI, CircleCI, Azure DevOps",
  },
  {
    category: "Test Management",
    color: "text-pink-700 border-pink-300 bg-pink-50",
    tools: "Jira, TestRail, Zephyr, qTest, Xray",
  },
];

export default function ToolsStack() {
  return (
    <section className="w-full bg-white px-6 py-20 md:px-10">
      <div className="mx-auto max-w-6xl">

        <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">
          Tools and Technologies
        </p>
        <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-5xl">Our Testing Stack</h2>
        <p className="mt-4 max-w-3xl text-slate-600">
          We are tool-agnostic and pick what fits your stack.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {toolGroups.map((group) => (
            <article
              key={group.category}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition duration-200 hover:border-indigo-200 hover:shadow-md"
            >
              <span
                className={`inline-block rounded-lg border px-2.5 py-1 text-xs font-bold uppercase tracking-wide ${group.color}`}
              >
                {group.category}
              </span>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.tools.split(", ").map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-700 shadow-sm"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
