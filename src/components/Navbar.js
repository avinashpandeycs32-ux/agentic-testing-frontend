import { useNavigate } from "react-router-dom";
import titleLogo from "./assets/title-logo.png";

export default function Navbar() {
  const navigate = useNavigate();
  const links = [
    { label: "Why Us",      href: "#value"    },
    { label: "Services",    href: "#services"  },
    { label: "Methodology", href: "#method"    },
    { label: "Models",      href: "#models"    },
    { label: "FAQ",         href: "#faq"       },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-indigo-500/10 bg-[#0a0a12]/80 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-3 md:px-10">

        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-3 transition hover:opacity-80"
        >
          <img
            src={titleLogo}
            alt="UserPass"
            className="h-10 w-10 rounded-xl bg-white object-contain p-1"
          />
          <div className="text-left">
            <p className="text-base font-bold text-white">UserPass</p>
            <p className="text-xs tracking-wide text-indigo-400">AI Testing Platform</p>
          </div>
        </button>

        <nav className="hidden gap-8 text-sm font-semibold text-slate-400 md:flex">
          {links.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="transition-colors duration-200 hover:text-white"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/login")}
            className="rounded-full border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-indigo-500/60 hover:text-white"
          >
            Log in
          </button>
          <button className="btn-primary rounded-full px-5 py-2 text-sm font-semibold">
            Get Started
          </button>
        </div>

      </div>
    </header>
  );
}
