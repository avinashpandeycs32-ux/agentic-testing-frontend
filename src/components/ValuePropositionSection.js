export default function ValueP() {
return(
<section id="value" className="mx-auto mt-20 w-full max-w-6xl px-6 md:px-10">
  <div className="section-card rounded-3xl p-7 md:p-12">
    <div className="max-w-3xl">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Why Teams Choose UserPass</p>
      <h2 className="mt-3 text-3xl font-bold leading-tight text-slate-900 md:text-5xl">
        Why QA Teams and CTOs Choose UserPass
      </h2>

      <p className="mt-5 text-base leading-relaxed text-slate-600 md:text-lg">
        Bugs in production cost more than money - they cost trust. Whether you're a 10-person startup shipping weekly or an enterprise managing thousands of test cases across global teams, the question is the same: what's slipping through? UserPass exists to answer that question. We test what your engineers don't have time to, in the dimensions most teams overlook, and we deliver findings you can act on the same day.
      </p>
    </div>

    <div className="mt-10 grid gap-5 md:grid-cols-3">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
        <div className="mb-4 w-11 rounded-xl bg-slate-900 py-2 text-center text-sm font-bold text-white">
            01
        </div>
        <h3 className="text-xl font-bold text-slate-900">
          Specialists, not generalists
        </h3>
        <p className="mt-3 leading-relaxed text-slate-600">
          Our testers are certified in their domains - ISTQB, CEH, IAAP, and more. You get experts, not interns running scripts.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
        <div className="mb-4 w-11 rounded-xl bg-slate-900 py-2 text-center text-sm font-bold text-white">
            02
        </div>
        <h3 className="text-xl font-bold text-slate-900">
          Engineered for both speed and depth
        </h3>
        <p className="mt-3 leading-relaxed text-slate-600">
          Startup-friendly turnaround, enterprise-grade rigor. We adapt our process to your release cadence.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
        <div className="mb-4 w-11 rounded-xl bg-slate-900 py-2 text-center text-sm font-bold text-white">
            03
        </div>
        <h3 className="text-xl font-bold text-slate-900">
          Findings you can ship against
        </h3>
        <p className="mt-3 leading-relaxed text-slate-600">
          Every report includes severity, reproduction steps, video evidence, and a recommended fix. No "it's broken, good luck."
        </p>
      </div>
    </div>
  </div>
</section>
)

}