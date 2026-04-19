export default function Hero() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-16">

      {/* Left Content */}
      <div className="max-w-xl">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Test Smarter. Ship Stronger. Sleep Better.
        </h1>

        <p className="mt-6 text-gray-600 text-lg">
          UserPass is a full-spectrum QA and software testing partner. We validate your software across eight critical quality dimensions — usability, scalability, efficiency, reliability, performance, accessibility, security, and stability — so every release ships with confidence.
        </p>

        <div className="mt-8 flex gap-4">
          <button className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
            Request for free Trial
          </button>

          {/* <button className="px-6 py-3 border rounded-xl hover:bg-gray-100">
            Watch Demo
          </button> */}
        </div>

        {/* Trust Line Section */}
        <div className="mt-8 text-center">

          {/* Text */}
          <p className="text-sm md:text-base text-gray-500 max-w-2xl mx-auto leading-relaxed">
            From <span className="font-medium text-gray-700">Series A startups</span> to{" "}
            <span className="font-medium text-gray-700">Fortune 500 enterprises</span> —{" "}
            <span className="font-semibold text-gray-900">200+ teams</span> trust{" "}
            <span className="font-semibold text-gray-900">UserPass</span> to catch what their developers can't.
          </p>

          {/* Optional Divider
          <div className="mt-6 flex items-center justify-center gap-2 opacity-40">
            <div className="h-px w-12 bg-gray-400"></div>
            <span className="text-xs uppercase tracking-widest text-gray-400">
              Trusted by
            </span>
            <div className="h-px w-12 bg-gray-400"></div>
          </div> */}

          {/* Logos Row (Optional)
          <div className="mt-4 flex flex-wrap justify-center items-center gap-6 opacity-60 grayscale">
            <img src="/logos/company1.svg" alt="company" className="h-6" />
            <img src="/logos/company2.svg" alt="company" className="h-6" />
            <img src="/logos/company3.svg" alt="company" className="h-6" />
            <img src="/logos/company4.svg" alt="company" className="h-6" />
            <img src="/logos/company5.svg" alt="company" className="h-6" />
          </div> */}

        </div>

      </div>

      {/* Right Image */}
      <div className="mt-10 md:mt-0">
        <img
          src="https://via.placeholder.com/500x350"
          alt="dashboard"
          className="rounded-xl shadow-lg"
        />
      </div>
    </section>
  );
}