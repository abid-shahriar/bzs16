import { NavLink } from "react-router-dom";
import { useState, useEffect, useCallback } from "react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const close = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [mobileOpen, close]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
      isActive
        ? "bg-cyan-500/10 text-cyan-400"
        : "text-neutral-400 hover:text-neutral-100"
    }`;

  return (
    <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-8">
      <NavLink
        to="/"
        className="flex items-center gap-1.5 transition-opacity hover:opacity-80"
      >
        <span className="font-display text-xl font-bold tracking-tight text-neutral-100 sm:text-2xl">
          BZS
        </span>
        <span className="font-display text-xl font-bold text-cyan-400 sm:text-2xl">
          &apos;16
        </span>
      </NavLink>

      <ul className="hidden items-center gap-1.5 sm:flex">
        <li>
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/student-info" className={linkClass}>
            Students
          </NavLink>
        </li>
      </ul>

      <button
        onClick={() => setMobileOpen((p) => !p)}
        className="flex flex-col gap-1 rounded-lg p-2 transition-colors hover:bg-neutral-700 sm:hidden"
        aria-label="Toggle navigation menu"
      >
        <span
          className={`block h-0.5 w-5 rounded-full bg-neutral-100 transition-all duration-300 ${
            mobileOpen ? "translate-y-1.5 rotate-45" : ""
          }`}
        />
        <span
          className={`block h-0.5 w-5 rounded-full bg-neutral-100 transition-all duration-300 ${
            mobileOpen ? "opacity-0" : ""
          }`}
        />
        <span
          className={`block h-0.5 w-5 rounded-full bg-neutral-100 transition-all duration-300 ${
            mobileOpen ? "-translate-y-1.5 -rotate-45" : ""
          }`}
        />
      </button>

      {mobileOpen && (
        <div className="absolute right-4 top-full z-50 mt-2 w-52 overflow-hidden rounded-xl border border-neutral-600 bg-neutral-700 shadow-2xl shadow-black/40 sm:hidden">
          <NavLink
            to="/"
            end
            onClick={close}
            className={({ isActive }) =>
              `block px-5 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-cyan-500/10 text-cyan-400"
                  : "text-neutral-400 hover:bg-neutral-600 hover:text-neutral-100"
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/student-info"
            onClick={close}
            className={({ isActive }) =>
              `block px-5 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-cyan-500/10 text-cyan-400"
                  : "text-neutral-400 hover:bg-neutral-600 hover:text-neutral-100"
              }`
            }
          >
            Students
          </NavLink>
        </div>
      )}
    </nav>
  );
}
