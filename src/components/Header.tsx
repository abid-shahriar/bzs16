import Navbar from "./Navbar";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-neutral-700/60 bg-neutral-800/80 backdrop-blur-lg">
      <Navbar />
    </header>
  );
}
