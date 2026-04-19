const toolGroups = [
  {
    category: "Test Automation",
    tools: "Selenium, Cypress, Playwright, Appium, TestCafe, WebdriverIO, Robot Framework",
  },
  {
    category: "Performance",
    tools: "JMeter, k6, Gatling, LoadRunner, Locust, BlazeMeter",
  },
  {
    category: "Security",
    tools: "Burp Suite, OWASP ZAP, Metasploit, Nessus, Acunetix, Nuclei",
  },
  {
    category: "Accessibility",
    tools: "axe DevTools, WAVE, Lighthouse, NVDA, JAWS, VoiceOver",
  },
  {
    category: "Mobile",
    tools: "Appium, Espresso, XCUITest, BrowserStack, Sauce Labs",
  },
  {
    category: "API Testing",
    tools: "Postman, REST Assured, SoapUI, Karate",
  },
  {
    category: "CI/CD",
    tools: "Jenkins, GitHub Actions, GitLab CI, CircleCI, Azure DevOps",
  },
  {
    category: "Test Management",
    tools: "Jira, TestRail, Zephyr, qTest, Xray",
  },
];

export default function ToolsStack() {
  return (
    <section className="mx-auto mt-20 w-full max-w-6xl px-6 md:px-10">
      <div className="section-card rounded-3xl p-7 md:p-12">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Tools and Technologies</p>
        <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-5xl">Our Testing Stack</h2>
        <p className="mt-4 max-w-3xl text-slate-600">
          We are tool-agnostic and pick what fits your stack.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {toolGroups.map((group) => (
            <article key={group.category} className="rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="text-sm font-extrabold uppercase tracking-wide text-slate-800">{group.category}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{group.tools}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
