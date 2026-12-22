// app/features/navigation/components/Navbar.tsx
import { Link } from "react-router";
import logo from "~/assets/logo_svg.svg";
import { FiPhone } from "react-icons/fi";
import { useEffect, useState } from "react";

const navLinks = [
  { to: "/usluge", label: "Usluge" },
  { to: "/reference", label: "Reference" },
  { to: "/o-nama", label: "O nama" },
  { to: "/kontakt", label: "Kontakt" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 md:p-4">
        <nav className="mx-auto flex items-center justify-between bg-white/75 backdrop-blur-md border border-white/20 px-4 sm:px-6 md:px-8 py-2 md:rounded-2xl">
          {/* Logo (always visible) */}
          <Link to="/" className="shrink-0 font-semibold" onClick={closeMenu}>
            <img
              src={logo}
              alt="qm2 Studio Logo"
              className="h-10 w-10 md:h-15 md:w-15 object-contain"
            />
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-4">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Side: Phone (desktop only) + CTA (always visible) + Hamburger (mobile only) */}
          <div className="flex items-center gap-3 md:gap-6">
            <a
              href="tel:+381659338131"
              className="hidden md:flex items-center gap-2 whitespace-nowrap"
            >
              +381 65 933 8131
            </a>

            <Link
              to="/catalog"
              onClick={closeMenu}
              className="group relative inline-flex items-center gap-2 overflow-hidden whitespace-nowrap rounded-full bg-neutral-900 px-4 py-2 md:px-5 md:py-2.5 text-sm md:text-base font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-neutral-800 hover:shadow-md active:translate-y-0 active:scale-[0.98]"
            >
              {/* Subtle diagonal sheen on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
              />
              <span className="relative">Kontaktirajte nas</span>
              <svg
                aria-hidden="true"
                className="relative h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 12h14m-6-6 6 6-6 6"
                />
              </svg>
            </Link>

            {/* Hamburger Button (mobile only) */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Otvori meni"
              aria-expanded={menuOpen}
              className="inline-flex md:hidden items-center justify-center p-2 -mr-2 text-neutral-800"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {/* Blurred Backdrop Overlay (mobile only) */}
      <div
        onClick={closeMenu}
        aria-hidden="true"
        className={`fixed inset-0 z-50 md:hidden bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Full-Height Slide-In Drawer (mobile only) */}
      <aside
        aria-label="Mobilna navigacija"
        className={`fixed top-0 right-0 z-50 md:hidden h-dvh w-72 max-w-[85vw] bg-white shadow-2xl flex flex-col justify-between p-6 transition-transform duration-300 ease-out ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Top Row: Logo + Close Button */}
        <div>
          <div className="flex items-center justify-between pb-6 border-b border-neutral-200">
            <Link to="/" onClick={closeMenu} className="shrink-0">
              <img
                src={logo}
                alt="qm2 Studio Logo"
                className="h-10 w-10 object-contain"
              />
            </Link>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Zatvori meni"
              className="p-2 -mr-2 text-neutral-800"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Staggered Nav Links */}
          <nav className="mt-6 flex flex-col gap-5 text-lg font-medium text-neutral-900">
            {navLinks.map((link, index) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={closeMenu}
                style={{
                  transitionDelay: menuOpen ? `${120 + index * 60}ms` : "0ms",
                }}
                className={`transition-all duration-300 ease-out ${
                  menuOpen
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 translate-x-6"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom Section: Phone + CTA */}
        <div
          style={{
            transitionDelay: menuOpen
              ? `${120 + navLinks.length * 60}ms`
              : "0ms",
          }}
          className={`pt-6 border-t border-neutral-200 flex flex-col gap-4 transition-all duration-300 ease-out ${
            menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <a
            href="tel:+381659338131"
            onClick={closeMenu}
            className="text-base font-medium text-neutral-800"
          >
            +381 65 933 8131
          </a>
          <Link
            to="/catalog"
            onClick={closeMenu}
            className="w-full text-center bg-neutral-900 text-white py-3 px-4 font-medium"
          >
            Kontaktirajte nas
          </Link>
        </div>
      </aside>
    </>
  );
}
