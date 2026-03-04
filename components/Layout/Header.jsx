import { useState, useEffect } from "react";
import { useRouter } from "next/router";

export default function Header() {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  function handleNav(path) {
    setMenuOpen(false);
    router.push(path);
  }

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled || menuOpen ? "rgba(252,248,240,0.97)" : "transparent",
        backdropFilter: scrolled || menuOpen ? "blur(12px)" : "none",
        borderBottom: scrolled || menuOpen ? "1px solid rgba(196,162,101,0.2)" : "none",
        boxShadow: scrolled || menuOpen ? "0 2px 20px rgba(90,60,20,0.08)" : "none",
      }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleNav("/")}
          className="font-bold tracking-tight transition-opacity hover:opacity-70"
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(1.05rem, 4vw, 1.25rem)",
            color: "#1a1007",
            letterSpacing: "-0.01em",
          }}
        >
          Marginalia
        </button>

        {/* Desktop nav */}
        <nav className="hidden sm:flex items-center gap-8">
          {[["Essays", "/"], ["About", "/"]].map(([label, path]) => (
            <button
              key={label}
              onClick={() => handleNav(path)}
              className="text-sm transition-colors hover:opacity-70"
              style={{
                color: "#5c4a32",
                fontFamily: "'Crimson Text', Georgia, serif",
                fontSize: "1rem",
                letterSpacing: "0.02em",
              }}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="sm:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {[
            menuOpen ? "rotate(45deg) translate(2px, 2px)" : "none",
            null,
            menuOpen ? "rotate(-45deg) translate(2px, -2px)" : "none",
          ].map((transform, i) =>
            i === 1 ? (
              <span
                key={i}
                className="block w-5 h-px transition-all duration-300"
                style={{ background: "#1a1007", opacity: menuOpen ? 0 : 1 }}
              />
            ) : (
              <span
                key={i}
                className="block w-5 h-px transition-all duration-300"
                style={{ background: "#1a1007", transform }}
              />
            )
          )}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="sm:hidden px-4 pb-5 pt-2" style={{ borderTop: "1px solid rgba(196,162,101,0.15)" }}>
          {[["Essays", "/"], ["About", "/"]].map(([label, path]) => (
            <button
              key={label}
              onClick={() => handleNav(path)}
              className="block w-full text-left py-3 text-base transition-opacity hover:opacity-60"
              style={{
                color: "#3d2e1e",
                fontFamily: "'Crimson Text', Georgia, serif",
                borderBottom: "1px solid rgba(196,162,101,0.1)",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}