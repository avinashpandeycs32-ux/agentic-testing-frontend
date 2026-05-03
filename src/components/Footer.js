import wordmark from "./assets/userpass-logo.png";

const EMAIL = "sales@userpass.in";

export default function Footer() {
  return (
    <footer
      className="w-full border-t border-slate-800/60 px-6 py-10 text-sm text-slate-500 md:px-10"
      style={{ background: "#0a0a12" }}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">

        {/* Wordmark */}
        <div className="flex justify-center md:justify-start">
          <img
            src={wordmark}
            alt="UserPass — AI Agent Based Testing Platform"
            className="h-10 w-auto rounded-lg bg-white object-contain px-3 py-1.5"
          />
        </div>

        {/* Email */}
        <a
          href={`mailto:${EMAIL}`}
          className="text-center text-sm font-medium text-slate-400 transition hover:text-indigo-400"
        >
          {EMAIL}
        </a>

        {/* Copyright */}
        <p className="text-center text-xs md:text-right">
          Release quality that earns trust. · © {new Date().getFullYear()} UserPass QA Studio
        </p>

      </div>
    </footer>
  );
}
