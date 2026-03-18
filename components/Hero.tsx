"use client";

import { useEffect, useRef, useState, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ArrowDown, Sparkles, FolderOpen, Clock, Handshake } from "lucide-react";

const ROLES = [
  "Frontend Developer",
  "Backend Developer",
  "Fullstack Developer",
  "UI / UX Designer",
];

const STATS = [
  { icon: FolderOpen, value: "5+", label: "Projects Completed" },
  { icon: Clock, value: "3mo", label: "Experience" },
  { icon: Handshake, value: "Open", label: "For Collaboration" },
];

export default function Hero() {
  const scope = useRef<HTMLElement>(null);
  const roleRef = useRef<HTMLSpanElement>(null);
  
  const [roleIndex, setRoleIndex] = useState(0);

  // 1. Use useLayoutEffect for GSAP to prevent "Flash of Unstyled Content"
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Set initial states to prevent the "buttons not showing" bug
      // This ensures they are invisible before the animation starts, then revealed
      gsap.set([".animate-in", ".stat-card", ".cta-btn"], { opacity: 0, y: 20 });

      tl.to(".animate-in", { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, delay: 0.2, clearProps: "all" })
        .to(".stat-card", { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, clearProps: "all" }, "-=0.4")
        .to(".cta-btn", { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, clearProps: "all" }, "-=0.3")
        .from(".scroll-indicator", { opacity: 0, y: 10, duration: 0.5, clearProps: "all" }, "-=0.2");

      // Floating animation
      gsap.to(".scroll-arrow", {
        y: 8,
        duration: 1.5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    }, scope);

    return () => ctx.revert();
  }, []);

  // 2. Optimized Role Switcher
  useEffect(() => {
    const timer = setInterval(() => {
      const nextIdx = (roleIndex + 1) % ROLES.length;
      
      gsap.to(roleRef.current, {
        y: -10,
        opacity: 0,
        duration: 0.3,
        onComplete: () => {
          setRoleIndex(nextIdx);
          gsap.fromTo(roleRef.current, 
            { y: 10, opacity: 0 }, 
            { y: 0, opacity: 1, duration: 0.3, clearProps: "all" }
          );
        }
      });
    }, 3000);

    return () => clearInterval(timer);
  }, [roleIndex]);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={scope}
      className="relative min-h-screen flex items-center overflow-hidden pt-20 bg-white dark:bg-black"
    >
      {/* Background Decor */}
      <div className="absolute inset-0 grid-bg -z-10" aria-hidden="true" />
      
      <div className="container-custom w-full">
        <div className="max-w-4xl">
          <p className="animate-in inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 dark:text-blue-300 text-xs font-bold tracking-widest uppercase mb-6">
            <Sparkles className="w-3 h-3" />
            Available for New Projects
          </p>

          <h1 className="animate-in text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.1] mb-6 text-slate-900 dark:text-white">
            I’m Shukhrat, a <br />
            <span className="text-blue-500 relative inline-block min-w-[300px]">
              <span ref={roleRef} className="inline-block">{ROLES[roleIndex]}</span>
              {/* SEO Shadow: Hidden from users, visible to bots */}
              <span className="sr-only">{ROLES.join(", ")}</span>
            </span>
          </h1>

          <p className="animate-in text-gray-500 dark:text-gray-400 text-lg md:text-xl leading-relaxed max-w-2xl mb-10">
            Building performant web applications with **Next.js** and **GSAP**. 
            Specializing in creating seamless user experiences and clean, scalable code.
          </p>

          {/* Stats Section */}
          <div className="flex flex-wrap gap-4 mb-12">
            {STATS.map((stat) => (
              <div key={stat.label} className="stat-card flex items-center gap-4 px-6 py-4 glass-card rounded-2xl border bg-white/70 dark:bg-white/5 border-slate-200 dark:border-white/10">
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 dark:text-blue-300">
                  <stat.icon size={20} />
                </div>
                <div>
                  <div className="text-xl font-bold text-slate-900 dark:text-white">{stat.value}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Buttons - Fixed visibility */}
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => scrollToId("projects")}
              className="cta-btn px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold transition-colors flex items-center gap-2"
            >
              <FolderOpen size={18} />
              View My Work
            </button>
            <button
              onClick={() => scrollToId("contact")}
              className="cta-btn px-8 py-4 bg-white/10 hover:bg-white/20 text-slate-900 dark:text-white border border-slate-200 dark:border-white/10 rounded-xl font-semibold transition-all"
            >
              Let&apos;s Talk
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div 
        className="scroll-indicator absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => scrollToId("about")}
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">Scroll</span>
        <ArrowDown className="scroll-arrow w-5 h-5 text-blue-500" />
      </div>
    </section>
  );
}