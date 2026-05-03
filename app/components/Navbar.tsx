"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const isHome = pathname === "/";
  const showSolid = scrolled || !isHome;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        showSolid
          ? "bg-kisa-brown-darkest/90 backdrop-blur-xl shadow-lg shadow-kisa-brown-darkest/10"
          : "bg-transparent"
      }`}
    >
      {/* Top accent line */}
      <div className="h-[2px] bg-gradient-to-r from-transparent via-kisa-cream/40 to-transparent" />

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 lg:px-8">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative">
            <Image
              src="/logo.jpg"
              alt="KISA TISU by hechefaar"
              width={56}
              height={56}
              className="rounded-full object-cover transition-all duration-300 group-hover:ring-2 group-hover:ring-kisa-cream/40 group-hover:ring-offset-2 group-hover:ring-offset-kisa-brown-darkest"
              priority
            />
            <div className="absolute -inset-1 rounded-full border border-kisa-cream/10 transition-opacity group-hover:opacity-0" />
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="text-sm font-serif tracking-[0.2em] text-kisa-cream">
              KISA TISU
            </span>
            <span className="text-[9px] tracking-[0.2em] text-kisa-cream/40 uppercase">
              by hechefaar
            </span>
          </div>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-5 py-2 text-xs tracking-[0.2em] uppercase transition-all duration-300 rounded-full ${
                  isActive
                    ? "text-kisa-cream bg-kisa-cream/10"
                    : "text-kisa-cream/60 hover:text-kisa-cream hover:bg-kisa-cream/5"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-kisa-cream" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Instagram CTA (desktop) */}
        <a
          href="https://ig.me/m/kisatisu"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2.5 rounded-full bg-kisa-cream/10 border border-kisa-cream/20 px-5 py-2.5 text-[11px] tracking-[0.15em] uppercase text-kisa-cream transition-all duration-300 hover:bg-kisa-cream hover:text-kisa-brown-darkest hover:shadow-lg hover:shadow-kisa-cream/10 group"
        >
          <svg className="h-4 w-4 transition-transform group-hover:scale-110" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <circle cx="12" cy="12" r="5" />
            <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
          </svg>
          DM Us
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden relative flex flex-col items-center justify-center w-10 h-10 rounded-full transition-colors hover:bg-kisa-cream/10"
          aria-label="Toggle menu"
        >
          <span
            className={`block h-0.5 w-5 bg-kisa-cream transition-all duration-300 ${
              mobileOpen ? "translate-y-[3px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-5 bg-kisa-cream transition-all duration-300 mt-1 ${
              mobileOpen ? "opacity-0 scale-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-5 bg-kisa-cream transition-all duration-300 mt-1 ${
              mobileOpen ? "-translate-y-[9px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu - full screen overlay */}
      <div
        className={`md:hidden fixed inset-0 top-0 transition-all duration-500 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 bg-kisa-brown-darkest/98 backdrop-blur-xl" />
        <div className="relative flex flex-col items-center justify-center h-full gap-8">
          {/* Close button */}
          <button
            onClick={() => setMobileOpen(false)}
            className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center rounded-full bg-kisa-cream/10"
            aria-label="Close menu"
          >
            <svg className="w-5 h-5 text-kisa-cream" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-serif text-4xl tracking-[0.2em] transition-all duration-300 ${
                pathname === link.href
                  ? "text-kisa-cream"
                  : "text-kisa-cream/40 hover:text-kisa-cream"
              }`}
              style={{
                animationDelay: `${i * 0.1}s`,
                animation: mobileOpen ? `fade-up 0.5s ease-out ${i * 0.1}s both` : "none",
              }}
            >
              {link.label}
            </Link>
          ))}

          <div
            className="mt-4"
            style={{
              animation: mobileOpen ? "fade-up 0.5s ease-out 0.3s both" : "none",
            }}
          >
            <a
              href="https://ig.me/m/kisatisu"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-full border border-kisa-cream/30 px-8 py-3.5 text-xs tracking-[0.2em] uppercase text-kisa-cream transition-all hover:bg-kisa-cream hover:text-kisa-brown-darkest"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
              </svg>
              DM Us
            </a>
          </div>

          {/* Decorative */}
          <div className="absolute bottom-12 text-center">
            <p className="text-[10px] tracking-[0.3em] text-kisa-cream/20 uppercase">
              Grace in Every Thread
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
