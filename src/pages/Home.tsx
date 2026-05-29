import { Link } from "react-router-dom";
import bzsLogo from "@/assets/img/bzs-logo.png";

export default function Home() {
  return (
    <div className="relative flex min-h-[calc(100vh-73px)] flex-col items-center justify-center overflow-hidden px-4 py-16 sm:px-6 sm:py-20">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.025]">
        <img src={bzsLogo} alt="" className="max-h-[60vh] w-auto object-contain" />
      </div>

      <div className="pointer-events-none absolute left-1/2 top-1/4 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/5 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center">
        <h1 className="mb-4 font-display text-3xl font-bold leading-tight tracking-tight text-neutral-100 sm:text-4xl md:text-5xl">
          Hellu there,{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-cyan-600 bg-clip-text text-transparent">
            Welcome
          </span>
        </h1>

        <p className="mx-auto mb-3 max-w-xl text-sm leading-relaxed text-neutral-400 sm:text-base">
          The not so official website of{" "}
          <span className="font-semibold text-neutral-100">
            Bogura Zilla School
          </span>{" "}
          Batch 2016, also known as{" "}
          <span className="font-semibold text-neutral-100">Fermion&rsquo;16</span>.
        </p>

        <p className="mx-auto mb-8 max-w-lg text-sm leading-relaxed text-neutral-500">
          Browse through and find almost everyone&rsquo;s info from our batch.
          Well, we said &ldquo;almost&rdquo; — BZS has all kinds of students,
          including ghosts. Their info remains a mystery... for now!
        </p>

        <Link
          to="/student-info"
          className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-cyan-500/25 transition-all duration-200 hover:bg-cyan-400 hover:shadow-xl hover:shadow-cyan-500/30 active:scale-[0.97]"
        >
          View Students Info
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13 7l5 5m0 0l-5 5m5-5H6"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
}
