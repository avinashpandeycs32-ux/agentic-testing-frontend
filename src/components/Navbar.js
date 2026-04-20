import { useNavigate } from "react-router-dom";
import Login from "./Login";

export default function Navbar() {
  
  const navigate = useNavigate();
    

    return (
      <header className="sticky top-0 z-30 border-b border-slate-200/60 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 md:px-10">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-slate-900 text-sm font-extrabold text-white">
              UP
            </div>
            <div>
              <p className="text-base font-bold text-slate-900">UserPass</p>
              <p className="text-xs tracking-wide text-slate-500">Quality Engineering</p>
            </div>
          </div>

          <nav className="hidden gap-8 text-sm font-semibold text-slate-600 md:flex">
            <a className="transition hover:text-slate-900" href="#value">Why Us</a>
            <a className="transition hover:text-slate-900" href="#services">Services</a>
            <a className="transition hover:text-slate-900" href="#method">Methodology</a>
            <a className="transition hover:text-slate-900" href="#models">Models</a>
            <a className="transition hover:text-slate-900" href="#faq">FAQ</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/login")}
              className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-500 hover:text-slate-900"
            >
              Log in
            </button>

            {/* <button className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700">
            Book Audit
          </button> */}
          </div>
        </div>
      </header>
    );
  }