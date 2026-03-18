"use client";

import { useState, useEffect, useRef } from "react";
import { Menu, X, Code2 } from "lucide-react";
import { gsap } from "gsap";
import { ThemeToggle } from "./Theme-Toggle";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const headerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLUListElement>(null);

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      // Active section detection
      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // GSAP entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(logoRef.current, {
        opacity: 0,
        x: -20,
        duration: 0.7,
        ease: "power3.out",
        delay: 0.2,
        clearProps: "all",
      });
      gsap.from(".nav-item", {
        opacity: 0,
        y: -10,
        duration: 0.5,
        stagger: 0.08,
        ease: "power3.out",
        delay: 0.4,
        clearProps: "all",
      });
      gsap.from(".header-cta", {
        opacity: 0,
        x: 20,
        duration: 0.7,
        ease: "power3.out",
        delay: 0.6,
        clearProps: "all",
      });
    });

    return () => ctx.revert();
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      window.scrollTo({ top: el.offsetTop - offset, behavior: "smooth" });
    }
  };

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "py-3 bg-white/80 dark:bg-black/80 backdrop-blur-xl border-b border-slate-200 dark:border-white/[0.06]"
          : "py-5 bg-transparent"
      }`}
    >
      <nav
        className="container-custom flex items-center justify-between"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <div ref={logoRef} className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
            <Code2 className="w-4 h-4 text-white" />
          </div>
          <span className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
            <span>shuhrat</span>
            <span className="gradient-text">.dev</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <ul
          ref={linksRef}
          className="hidden md:flex items-center gap-1"
          role="list"
        >
          {navLinks.map((link) => (
            <li key={link.href} className="nav-item">
              <button
                onClick={() => handleNav(link.href)}
                className={`nav-link px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeSection === link.href.replace("#", "")
                    ? "text-slate-900 dark:text-white bg-slate-200/50 dark:bg-white/5"
                    : "text-gray-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-white/5"
                }`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4 header-cta">
          <ThemeToggle />
          <button
            onClick={() => handleNav("#contact")}
            className="btn-primary text-xs py-2.5 px-5"
          >
            Hire Me
          </button>
        </div>

        {/* Mobile burger */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 text-gray-500 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-white/20 transition-colors duration-200"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden mobile-menu-enter border-t border-slate-200 dark:border-white/[0.06] bg-white/95 dark:bg-black/95 backdrop-blur-xl">
          <nav className="container-custom py-4">
            <ul className="flex flex-col gap-1" role="list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-200 ${
                      activeSection === link.href.replace("#", "")
                        ? "text-blue-500 bg-blue-500/10"
                        : "text-gray-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-white/5"
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li className="pt-2">
                <button
                  onClick={() => handleNav("#contact")}
                  className="btn-primary w-full justify-center"
                >
                  Hire Me
                </button>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
