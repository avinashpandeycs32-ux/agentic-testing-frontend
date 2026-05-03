import { Crosshair, Zap, ClipboardCheck } from "lucide-react";

const features = [
  {
    num: "01",
    Icon: Crosshair,
    title: "Specialists, not generalists",
    desc: "Our testers are certified in their domains — ISTQB, CEH, IAAP, and more. You get experts, not interns running scripts.",
  },
  {
    num: "02",
    Icon: Zap,
    title: "Engineered for speed and depth",
    desc: "Startup-friendly turnaround, enterprise-grade rigor. We adapt our process to your release cadence without cutting corners.",
  },
  {
    num: "03",
    Icon: ClipboardCheck,
    title: "Findings you can ship against",
    desc: `Every report includes severity, reproduction steps, video evidence, and a recommended fix. No "it's broken, good luck."`,
  },
];

export default function ValueP() {
  return (
    <section id="value" className="w-full bg-white px-6 py-20 md:px-10">
      <div className="mx-auto max-w-6xl">

        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">
            Why Teams Choose UserPass
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-tight text-slate-900 md:text-5xl">
            Why QA Teams and CTOs<br className="hidden md:block" /> Choose UserPass
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600 md:text-lg">
            Bugs in production cost more than money — they cost trust. Whether you're a 10-person startup
            shipping weekly or an enterprise managing thousands of test cases, the question is the same:
            what's slipping through? UserPass exists to answer that question. We test what your engineers
            don't have time to, in the dimensions most teams overlook, and deliver findings you can act on
            the same day.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {features.map(({ num, Icon, title, desc }) => (
            <div
              key={num}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
            >
              <div className="mb-5 flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl border border-indigo-100 bg-indigo-50">
                  <Icon size={20} className="text-indigo-600" strokeWidth={1.75} />
                </div>
                <span className="text-xs font-bold tracking-wider text-indigo-500">{num}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900">{title}</h3>
              <p className="mt-3 leading-relaxed text-slate-600">{desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
