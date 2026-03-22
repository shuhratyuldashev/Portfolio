"use client";

import { useLayoutEffect, useRef, useState, useMemo } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

type SkillCategory = "All" | "Frontend" | "Backend" | "Design" | "Other";

interface Skill {
  name: string;
  level: number;
  category: Exclude<SkillCategory, "All">;
  icon: string;
  invertDark?: boolean; // Added to handle black logos in dark mode
}

// Using Devicon CDN for high-quality SVG logos
const SKILLS: Skill[] = [
  // Frontend
  { name: "React", level: 4, category: "Frontend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
  { name: "Next.js", level: 3, category: "Frontend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg", invertDark: true },
  { name: "Vue", level: 4, category: "Frontend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg" },
  { name: "Nuxt.js", level: 3, category: "Frontend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nuxtjs/nuxtjs-original.svg", invertDark: true },
  { name: "TypeScript", level: 4, category: "Frontend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
  { name: "JavaScript", level: 5, category: "Frontend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
  { name: "TailwindCSS", level: 5, category: "Frontend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "HTML & CSS", level: 5, category: "Frontend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
  { name: "GSAP", level: 3, category: "Frontend", icon: "https://cdn.worldvectorlogo.com/logos/gsap-greensock.svg" },
  { name: "Framer Motion", level: 3, category: "Frontend", icon: "https://logo.svgcdn.com/devicon/framermotion-original.svg", invertDark: true },
  { name: "Zustand", level: 3, category: "Frontend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/zustand/zustand-original.svg" },
  { name: "Pinia", level: 3, category: "Frontend", icon: "https://pinia-ru.netlify.app/logo.svg" },
  { name: "Tanstack Query", level: 3, category: "Frontend", icon: "https://camo.githubusercontent.com/f6e797ec5f7fcfd4c06e630e7f42d54758549871aaacb54edf15410f8f27b931/68747470733a2f2f7777772e6a6f6573616c696e61732e6465762f5f617374726f2f72712e42366533523754355f534e6736342e77656270" },

  // Backend
  { name: "Node.js", level: 4, category: "Backend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
  { name: "Express", level: 4, category: "Backend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg", invertDark: true },
  { name: "Django", level: 3, category: "Backend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg", invertDark: true },
  { name: "PostgreSQL", level: 3, category: "Backend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
  { name: "MongoDB", level: 3, category: "Backend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" },
  { name: "Supabase", level: 4, category: "Backend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg" },
  { name: "Prisma", level: 3, category: "Backend", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg", invertDark: true },
  
  { name: "Figma", level: 4, category: "Other", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" },
  { name: "Git", level: 4, category: "Other", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
  { name: "GitHub", level: 4, category: "Other", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg", invertDark: true },
  { name: "Docker", level: 2, category: "Other", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
  { name: "Linux", level: 3, category: "Other", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg" },
];

const CATEGORIES: SkillCategory[] = ["All", "Frontend", "Backend", "Other"];
const LEVEL_LABELS = ["", "Beginner", "Basic", "Intermediate", "Advanced", "Expert"];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>("All");
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => 
    activeCategory === "All" ? SKILLS : SKILLS.filter((s) => s.category === activeCategory),
    [activeCategory]
  );

  const handleFilter = (cat: SkillCategory) => {
    setActiveCategory(cat);
    // Explicitly target the newly rendered items
    setTimeout(() => {
      gsap.fromTo(".skill-item", 
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.3, stagger: 0.04, ease: "back.out(1.5)", clearProps: "all" }
      );
    }, 10);
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".skills-heading", {
        scrollTrigger: { trigger: ".skills-heading", start: "top 85%" },
        opacity: 0, y: 30, duration: 0.7, ease: "power3.out", clearProps: "all",
      });

      gsap.from(".filter-tabs", {
        scrollTrigger: { trigger: ".filter-tabs", start: "top 85%" },
        opacity: 0, y: 20, duration: 0.5, ease: "power3.out", clearProps: "all",
      });

      gsap.fromTo(".skill-item", 
        { opacity: 0, scale: 0.85 },
        {
          scrollTrigger: { trigger: ".skills-grid", start: "top 80%" },
          opacity: 1, scale: 1, duration: 0.4, stagger: 0.05, ease: "back.out(1.7)", clearProps: "all",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="section-padding relative bg-white dark:bg-black overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-white/[0.06] to-transparent" />

      <div className="container-custom">
        <div className="skills-heading text-center mb-10">
          <p className="text-blue-500 text-xs font-bold tracking-widest uppercase mb-3">Tech Stack</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4 text-slate-900 dark:text-white">
            My Arsenal
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-lg">
            The technologies I use to build modern, performant web applications.
          </p>
        </div>

        <div className="filter-tabs flex flex-wrap justify-center gap-3 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleFilter(cat)}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold tracking-wide transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                  : "bg-white/50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div ref={gridRef} className="skills-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filtered.map((skill) => (
            <div
              key={skill.name}
              className="skill-item group glass-card rounded-2xl p-5 flex flex-col items-center justify-center gap-3 border border-slate-200 dark:border-white/5 hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-1"
              title={`${skill.name} — ${LEVEL_LABELS[skill.level]}`}
            >
              <div className="relative w-10 h-10 mb-1 transition-transform duration-300 group-hover:scale-110">
                <Image
                  src={skill.icon}
                  alt={`${skill.name} logo`}
                  fill
                  sizes="40px"
                  className={`object-contain ${skill.invertDark ? "dark:invert" : ""}`}
                />
              </div>
              <p className="text-sm font-semibold text-slate-700 dark:text-gray-300 text-center group-hover:text-blue-500 dark:group-hover:text-white transition-colors duration-200">
                {skill.name}
              </p>
              <span className="text-xs text-slate-500 dark:text-gray-400">{LEVEL_LABELS[skill.level]}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}