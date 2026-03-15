"use client";

import { useEffect, useRef, useState } from "react";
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
  const sectionRef = useRef<HTMLElement>(null);
  const greetRef = useRef<HTMLParagraphElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const roleRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayRole, setDisplayRole] = useState(ROLES[0]);
  const [isAnimating, setIsAnimating] = useState(false);

  // Role text switching with GSAP
  useEffect(() => {
    const interval = setInterval(() => {
      if (isAnimating) return;
      setIsAnimating(true);

      const el = roleRef.current;
      if (!el) return;

      gsap.to(el, {
        y: -20,
        opacity: 0,
        duration: 0.35,
        ease: "power2.in",
        onComplete: () => {
          const nextIdx = (roleIndex + 1) % ROLES.length;
          setRoleIndex(nextIdx);
          setDisplayRole(ROLES[nextIdx]);
          gsap.fromTo(
            el,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.4,
              ease: "power3.out",
              onComplete: () => setIsAnimating(false),
            }
          );
        },
      });
    }, 2500);

    return () => clearInterval(interval);
  }, [roleIndex, isAnimating]);

  // Entrance animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      tl.from(greetRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: "power3.out",
      })
        .from(
          nameRef.current,
          {
            opacity: 0,
            y: 30,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.3"
        )
        .from(
          roleRef.current,
          {
            opacity: 0,
            y: 20,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.3"
        )
        .from(
          descRef.current,
          {
            opacity: 0,
            y: 20,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .from(
          ".stat-card",
          {
            opacity: 0,
            y: 20,
            duration: 0.5,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.3"
        )
        .from(
          ".cta-btn",
          {
            opacity: 0,
            y: 20,
            duration: 0.5,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .from(
          scrollRef.current,
          {
            opacity: 0,
            y: 10,
            duration: 0.5,
            ease: "power3.out",
          },
          "-=0.1"
        );

      // Floating scroll arrow
      gsap.to(scrollRef.current, {
        y: 8,
        duration: 1.5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToAbout = () => {
    const el = document.getElementById("about");
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });
  };

  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });
  };

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center grid-bg pt-20"
      aria-labelledby="hero-heading"
    >
      {/* Decorative ring */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-white/[0.03] hidden lg:block"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-white/[0.02] hidden lg:block"
      />

      <div className="container-custom w-full py-16 lg:py-0">
        <div className="max-w-3xl">
          {/* Greeting chip */}
          <p
            ref={greetRef}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold tracking-widest uppercase mb-6"
          >
            <Sparkles className="w-3 h-3" />
            Hello, World! 👋
          </p>

          {/* Main heading */}
         <h1
          ref={nameRef}
          id="hero-heading"
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-medium tracking-tight leading-[0.9] mb-5"
        >
          My name is <span>Shukhrat</span>
        </h1>

        <div className="flex items-center gap-3 mb-6 h-10 sm:h-12 text-xl sm:text-2xl md:text-3xl">
          <span>And I&apos;m a</span>

          <span
            ref={roleRef}
            className="font-semibold text-blue-500"
            aria-live="polite"
            aria-atomic="true"
          >
            {displayRole}
          </span>
        </div>


          <p
            ref={descRef}
            className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-xl mb-10"
          >
            Building modern, performant and beautiful web applications. Turning
            ideas into real digital products with clean code and thoughtful
            design.
          </p>

          {/* Stats */}
          <div
            ref={statsRef}
            className="flex flex-wrap gap-4 mb-10"
            role="list"
            aria-label="Quick stats"
          >
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="stat-card flex items-center gap-3 px-5 py-3 glass-card rounded-xl"
                role="listitem"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-500/15 flex items-center justify-center flex-shrink-0">
                  <stat.icon className="w-4 h-4 text-blue-400" />
                </div>
                <div>
                  <div className="text-lg font-bold text-white leading-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-500">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div
            ref={ctaRef}
            className="flex flex-wrap gap-3"
          >
            <button
              onClick={scrollToProjects}
              className="cta-btn btn-primary"
              aria-label="View my projects"
            >
              <FolderOpen className="w-4 h-4" />
              View Projects
            </button>
            <button
              onClick={scrollToContact}
              className="cta-btn btn-secondary"
              aria-label="Contact me"
            >
              Contact Me
              <ArrowDown className="w-4 h-4 rotate-[-45deg]" />
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer opacity-40 hover:opacity-70 transition-opacity duration-200"
        onClick={scrollToAbout}
        aria-label="Scroll to about section"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && scrollToAbout()}
      >
        <span className="text-xs font-medium text-gray-500 tracking-widest uppercase">
          Scroll
        </span>
        <ArrowDown className="w-4 h-4 text-gray-500" />
      </div>
    </section>
  );
}
