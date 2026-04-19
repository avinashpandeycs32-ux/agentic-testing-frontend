export default function ValueP() {


return(
<section className="py-20 bg-white">
  <div className="max-w-6xl mx-auto px-6">
    
    {/* Heading */}
    <div className="text-center max-w-3xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 leading-tight">
        Why QA Teams and CTOs Choose{" "}
        <span className="text-black">UserPass</span>
      </h2>

      <p className="mt-5 text-gray-600 text-lg leading-relaxed">
        Bugs in production cost more than money — they cost trust. Whether you're a 
        10-person startup shipping weekly or an enterprise managing thousands of test 
        cases across global teams, the question is the same: what's slipping through? 
        <span className="text-gray-800 font-medium"> UserPass </span>
        exists to answer that question. We test what your engineers don't have time to, 
        in the dimensions most teams overlook, and we deliver findings you can act on 
        the same day.
      </p>
    </div>

    {/* Cards */}
    <div className="mt-14 grid gap-6 md:grid-cols-3">
      
      {/* Card 1 */}
      <div className="group p-6 rounded-2xl border border-gray-200 hover:border-gray-300 transition bg-white shadow-sm hover:shadow-md">
        <div className="mb-4">
          <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-900 text-white text-sm font-semibold">
            01
          </div>
        </div>
        <h3 className="text-lg font-semibold text-gray-900">
          Specialists, not generalists
        </h3>
        <p className="mt-3 text-gray-600 leading-relaxed">
          Our testers are certified in their domains — ISTQB, CEH, IAAP, and more. 
          You get experts, not interns running scripts.
        </p>
      </div>

      {/* Card 2 */}
      <div className="group p-6 rounded-2xl border border-gray-200 hover:border-gray-300 transition bg-white shadow-sm hover:shadow-md">
        <div className="mb-4">
          <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-900 text-white text-sm font-semibold">
            02
          </div>
        </div>
        <h3 className="text-lg font-semibold text-gray-900">
          Engineered for both speed and depth
        </h3>
        <p className="mt-3 text-gray-600 leading-relaxed">
          Startup-friendly turnaround, enterprise-grade rigor. We adapt our process 
          to your release cadence.
        </p>
      </div>

      {/* Card 3 */}
      <div className="group p-6 rounded-2xl border border-gray-200 hover:border-gray-300 transition bg-white shadow-sm hover:shadow-md">
        <div className="mb-4">
          <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-900 text-white text-sm font-semibold">
            03
          </div>
        </div>
        <h3 className="text-lg font-semibold text-gray-900">
          Findings you can ship against
        </h3>
        <p className="mt-3 text-gray-600 leading-relaxed">
          Every report includes severity, reproduction steps, video evidence, and a 
          recommended fix. No “it's broken, good luck.”
        </p>
      </div>

    </div>

  </div>
</section>
)

}