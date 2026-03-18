"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code2, Github, Linkedin, Send, ExternalLink } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const SOCIAL_LINKS = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/shuhratyuldashev",
    color: "hover:text-white",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com/in/shuhratyuldashev",
    color: "hover:text-blue-400",
  },
  {
    icon: Send,
    label: "Telegram",
    href: "https://t.me/shuhratyuldashev",
    color: "hover:text-blue-400",
  },
  {
    icon: ExternalLink,
    label: "HH.uz",
    href: "https://hh.uz",
    color: "hover:text-red-400",
  },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".footer-content", {
        scrollTrigger: {
          trigger: ".footer-content",
          start: "top 90%",
        },
        opacity: 0,
        y: 30,
        duration: 0.7,
        ease: "power3.out",
        clearProps: "all",
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleNav = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });
  };

  return (
    <footer ref={footerRef} className="relative border-t bg-white dark:bg-black border-slate-200 dark:border-white/[0.06]">
      {/* Top divider glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

      <div className="container-custom py-12 footer-content">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                <Code2 className="w-4 h-4 text-white" />
              </div>
              <span className="text-base font-bold text-slate-900 dark:text-white">
                <span>shuhrat</span>
                <span className="gradient-text">.dev</span>
              </span>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed max-w-xs mb-5">
              Fullstack developer building modern, performant, and beautiful web
              applications. Open for new opportunities.
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3" aria-label="Social media links">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={`w-9 h-9 rounded-lg glass-card flex items-center justify-center bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-gray-500 dark:text-gray-400 ${social.color} transition-all duration-200 hover:border-blue-500/20 hover:scale-110`}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 tracking-widest uppercase mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5" role="list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="text-sm text-gray-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors duration-200 text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 tracking-widest uppercase mb-4">
              Contact
            </h3>
            <ul className="space-y-2.5" role="list">
              <li>
                <a
                  href="mailto:shuhrat@example.com"
                  className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-400 transition-colors duration-200 block"
                >
                  shuhrat@example.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+998901234567"
                  className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-400 transition-colors duration-200 block"
                >
                  +998 90 123 45 67
                </a>
              </li>
              <li className="text-sm text-gray-500 dark:text-gray-400">Tashkent, Uzbekistan</li>
            </ul>

            <div className="mt-6">
              <button
                onClick={() => handleNav("#contact")}
                className="btn-primary text-xs py-2.5"
              >
                Hire Me
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-200 dark:border-white/[0.05] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 dark:text-gray-600 text-xs">
            © 2026 Shuhrat Yuldashev. All rights reserved.
          </p>
          <p className="text-gray-500 dark:text-gray-600 text-xs">
            Built with{" "}
            <span className="text-blue-500">Next.js</span> &{" "}
            <span className="text-blue-500">TailwindCSS</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
