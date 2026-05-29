export default function Footer() {
  return (
    <footer className="border-t border-neutral-700/60">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
        <div className="flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-2">
          <p className="text-xs text-neutral-500 sm:text-sm">
            Design &amp; Code{" "}
            <a
              href="https://abidshahriar.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-cyan-400 transition-colors hover:text-cyan-300"
            >
              Abid Sh Akash
            </a>
          </p>
          <span className="hidden text-neutral-600 sm:inline">&middot;</span>
          <p className="text-xs text-neutral-500 sm:text-sm">
            &reg; all rights reserved by no one actually
          </p>
        </div>
      </div>
    </footer>
  );
}
