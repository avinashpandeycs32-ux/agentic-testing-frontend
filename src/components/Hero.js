export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center px-6 py-24 text-center">

      {/* HEADLINE */}
      <h1 className="max-w-3xl text-4xl font-bold leading-tight text-slate-900 md:text-6xl">
       Test Smarter 
        <br />
        Ship Stronger. Sleep Better.
      </h1>

      {/* SUBTEXT */}
      <p className="mt-6 max-w-xl text-lg text-slate-600">
        {" "}
        <span className="font-semibold text-slate-900 underline decoration-orange-500">
        UserPass testing across 8 key dimensions for confident releases by AI.
        </span>{" "}
       
      </p>

      {/* INPUT BOX */}
      <div className="mt-10 flex w-full max-w-xl items-center rounded-2xl bg-[#1c1917] p-2 shadow-lg">

        <input
          type="text"
          placeholder="Enter Your URL ..."
          className="flex-1 bg-transparent px-4 py-3 text-white placeholder:text-gray-400 outline-none"
        />

        <button className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-black text-xl font-bold">
          →
        </button>
      </div>

      {/* TRUST TEXT */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500">
        <span>• No CC required</span>
        <span>• Your data is safe</span>
        <span>• Powered by Claude</span>
      </div>

      {/* STATS */}
      <div className="mt-16 flex flex-wrap items-center justify-center gap-10 border-t pt-8 text-slate-700">

        <div className="flex items-center gap-2">
          <span className="text-xl">👥</span>
          <p className="text-lg font-semibold">1K+</p>
          <span className="text-sm text-slate-500">Builders trust us</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xl">🌍</span>
          <p className="text-lg font-semibold">10+</p>
          <span className="text-sm text-slate-500">Countries worldwide</span>
        </div>
      </div>

      <p className="mt-4 text-xs uppercase tracking-widest text-orange-500">
        Trusted by builders worldwide
      </p>

    </section>
  );
}