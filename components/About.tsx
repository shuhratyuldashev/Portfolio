"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Coffee, Lightbulb } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const TIMELINE = [
  {
    year: "2024",
    title: "Started Learning Programming",
    desc: "Began the journey with HTML, CSS, and JavaScript. Fell in love with building things for the web.",
    color: "from-blue-500 to-blue-600",
  },
  {
    year: "2024",
    title: "Learned Frontend",
    desc: "Dove deep into React and Vue ecosystem, TypeScript, and modern frontend tooling. Built first real components.",
    color: "from-blue-400 to-blue-500",
  },
  {
    year: "2025",
    title: "Internship as Frontend Developer",
    desc: "Developed complete fullstack applications. Started exploring Node.js, Express, and databases.",
    color: "from-blue-500 to-purple-500",
  },
  {
    year: "2025",
    title: "Backend & Databases",
    desc: "Deep-dived into PostgreSQL, Supabase, Django and Express REST APIs. Built scalable backend services.",
    color: "from-purple-500 to-purple-800",
  },
  {
    year: "2026",
    title: "Real-World Products",
    desc: "Working on production-grade products. Focused on performance, scalability, and great UX.",
    color: "from-purple-500 to-purple-600",
  },
];

const TECH_STACK = {
  frontend: ["React", "Next.js", "Vue 3", "Nuxt 4", "TypeScript", "Tailwind CSS"],
  backend: ["Node.js", "PostgreSQL", "Supabase", "REST APIs"],
  design: ["Figma", "UI / UX Design"]
};

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section heading
      gsap.from(".about-heading", {
        scrollTrigger: {
          trigger: ".about-heading",
          start: "top 85%",
        },
        opacity: 0,
        y: 30,
        duration: 0.7,
        ease: "power3.out",
        clearProps: "all",
      });

      // Left column
      gsap.from(".about-left", {
        scrollTrigger: {
          trigger: ".about-left",
          start: "top 80%",
        },
        opacity: 0,
        x: -40,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "all",
      });

      // Timeline items
      gsap.from(".timeline-item", {
        scrollTrigger: {
          trigger: ".timeline-wrapper",
          start: "top 75%",
        },
        opacity: 0,
        x: 30,
        duration: 0.6,
        stagger: 0.15,
        ease: "power3.out",
        clearProps: "all",
      });

      // Tech stack badges
      gsap.from(".tech-badge", {
        scrollTrigger: {
          trigger: ".tech-stack-grid",
          start: "top 85%",
        },
        opacity: 0,
        scale: 0.85,
        duration: 0.4,
        stagger: 0.06,
        ease: "back.out(1.7)",
        clearProps: "all",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-padding relative bg-white dark:bg-black"
      aria-labelledby="about-heading-id"
    >
      <div className="container-custom">
        {/* Section label */}
        <div className="about-heading text-center mb-16">
          <p className="text-blue-400 dark:text-blue-300 text-xs font-bold tracking-widest uppercase mb-3">
            About Me
          </p>
          <h2
            id="about-heading-id"
            className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white"
          >
            Who I Am
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Bio */}
          <div className="about-left space-y-6">
            <div className="glass-card rounded-2xl p-7 bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/10">
              <div className="flex items-start gap-4 mb-5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                  <Coffee className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1 text-slate-900 dark:text-white">Shuhrat Yuldashev</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    Tashkent, Uzbekistan
                  </p>
                </div>
              </div>

              <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm mb-4">
                I&apos;m a passionate Fullstack Developer who loves turning
                complex problems into elegant digital solutions. With a strong
                focus on both frontend aesthetics and backend efficiency, I
                build products that are as beautiful as they are functional.
              </p>
              <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm">
                I specialize in the React / Next.js ecosystem for frontend and
                Node.js / PostgreSQL for backend. I care deeply about
                performance, developer experience, and shipping great products
                fast.
              </p>
            </div>

            {/* What I solve */}
            <div className="glass-card rounded-2xl p-7 bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/10">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 rounded-lg bg-blue-500/15 flex items-center justify-center">
                  <Lightbulb className="w-4 h-4 text-blue-400 dark:text-blue-300" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">What Problems I Solve</h3>
              </div>
              <ul className="space-y-2.5">
                {[
                  "Building responsive, pixel-perfect UI from Figma designs",
                  "Creating fast, scalable REST APIs and backend systems",
                  "Integrating databases, auth, and third-party services",
                  "Optimizing performance and Core Web Vitals",
                  "Delivering full products from concept to deployment",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-gray-500 dark:text-gray-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

           {/* Tech stack - Categorized */}
<div className="space-y-8">
  <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-6 uppercase tracking-widest">
    Technical Toolkit
  </h3>
  
  <div className="grid gap-6 sm:grid-cols-3 tech-stack-grid">
    {/* Frontend Category */}
    <div className="space-y-3">
      <h4 className="text-[10px] font-black uppercase text-blue-500/70 tracking-tighter">Frontend</h4>
      <div className="flex flex-wrap gap-2">
        {TECH_STACK.frontend.map((tech) => (
          <span key={tech} className="tech-badge px-3 py-1 rounded-lg bg-blue-500/5 border border-blue-500/10 text-blue-400 dark:text-blue-300 text-[11px] font-medium transition-colors hover:bg-blue-500/10">
            {tech}
          </span>
        ))}
      </div>
    </div>

    {/* Backend Category */}
    <div className="space-y-3 border-l border-slate-200 dark:border-white/5 pl-6 sm:border-l sm:pl-6 border-none sm:border-solid">
      <h4 className="text-[10px] font-black uppercase text-blue-500/70 tracking-tighter">Backend</h4>
      <div className="flex flex-wrap gap-2">
        {TECH_STACK.backend.map((tech) => (
          <span key={tech} className="tech-badge px-3 py-1 rounded-lg bg-blue-500/5 border border-blue-500/10 text-blue-400 dark:text-blue-300 text-[11px] font-medium transition-colors hover:bg-blue-500/10">
            {tech}
          </span>
        ))}
      </div>
    </div>

    {/* Design Category */}
    <div className="space-y-3 border-l border-slate-200 dark:border-white/5 pl-6 sm:border-l sm:pl-6 border-none sm:border-solid">
      <h4 className="text-[10px] font-black uppercase text-blue-500/70 tracking-tighter">Design</h4>
      <div className="flex flex-wrap gap-2">
        {TECH_STACK.design.map((tech) => (
          <span key={tech} className="tech-badge px-3 py-1 rounded-lg bg-blue-500/5 border border-blue-500/10 text-blue-400 dark:text-blue-300 text-[11px] font-medium transition-colors hover:bg-blue-500/10">
            {tech}
          </span>
        ))}
      </div>
    </div>
  </div>
</div>
          </div>

          {/* Right: Timeline */}
          <div className="timeline-wrapper">
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-6 uppercase tracking-widest">
              My Journey
            </h3>
            <ol className="relative space-y-0" aria-label="Career timeline">
              {/* Vertical line */}
              <div
                className="absolute left-[18px] top-2 bottom-2 w-px bg-gradient-to-b from-blue-500/60 via-blue-500/20 to-transparent"
                aria-hidden="true"
              />

              {TIMELINE.map((item, i) => (
                <li key={i} className="timeline-item relative flex gap-6 pb-8 last:pb-0">
                  {/* Dot */}
                  <div
                    className={`relative z-10 w-9 h-9 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0`}
                    aria-hidden="true"
                  >
                    <span className="text-white text-[10px] font-black">
                      {item.year.slice(2)}
                    </span>
                  </div>

                  <div className="flex-1 pt-1 pb-2">
                    <time
                      dateTime={item.year}
                      className="text-xs font-bold text-blue-400 dark:text-blue-300 tracking-widest uppercase mb-1 block"
                    >
                      {item.year}
                    </time>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                      {item.title}
                    </h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
