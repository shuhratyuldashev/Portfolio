"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type SkillCategory = "All" | "Frontend" | "Backend" | "Design" | "Other";

interface Skill {
  name: string;
  level: number; // 1-5
  category: Exclude<SkillCategory, "All">;
  emoji: string;
}

const SKILLS: Skill[] = [
  // Frontend
  { name: "React", level: 4, category: "Frontend", emoji: "⚛️" },
  { name: "Next.js", level: 4, category: "Frontend", emoji: "▲" },
  { name: "TypeScript", level: 4, category: "Frontend", emoji: "🔷" },
  { name: "JavaScript", level: 5, category: "Frontend", emoji: "🟡" },
  { name: "TailwindCSS", level: 5, category: "Frontend", emoji: "🎨" },
  { name: "HTML & CSS", level: 5, category: "Frontend", emoji: "🌐" },
  { name: "GSAP", level: 3, category: "Frontend", emoji: "✨" },
  { name: "Redux", level: 3, category: "Frontend", emoji: "📦" },
  // Backend
  { name: "Node.js", level: 4, category: "Backend", emoji: "🟢" },
  { name: "Express", level: 4, category: "Backend", emoji: "🚂" },
  { name: "PostgreSQL", level: 3, category: "Backend", emoji: "🐘" },
  { name: "Supabase", level: 4, category: "Backend", emoji: "⚡" },
  { name: "REST APIs", level: 4, category: "Backend", emoji: "🔗" },
  { name: "Prisma", level: 3, category: "Backend", emoji: "💎" },
  // Design
  { name: "Figma", level: 4, category: "Design", emoji: "🎯" },
  { name: "UI Design", level: 3, category: "Design", emoji: "🖌️" },
  { name: "Prototyping", level: 3, category: "Design", emoji: "📱" },
  // Other
  { name: "Git", level: 4, category: "Other", emoji: "🔀" },
  { name: "GitHub", level: 4, category: "Other", emoji: "🐙" },
  { name: "Docker", level: 2, category: "Other", emoji: "🐳" },
  { name: "Linux", level: 3, category: "Other", emoji: "🐧" },
  { name: "Vercel", level: 4, category: "Other", emoji: "🚀" },
];

const CATEGORIES: SkillCategory[] = ["All", "Frontend", "Backend", "Design", "Other"];

const LEVEL_LABELS = ["", "Beginner", "Basic", "Intermediate", "Advanced", "Expert"];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>("All");
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filtered =
    activeCategory === "All"
      ? SKILLS
      : SKILLS.filter((s) => s.category === activeCategory);

  // Animate on filter change
  const handleFilter = (cat: SkillCategory) => {
    setActiveCategory(cat);
    gsap.from(".skill-item", {
      opacity: 0,
      scale: 0.9,
      duration: 0.3,
      stagger: 0.04,
      ease: "back.out(1.5)",
    });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".skills-heading", {
        scrollTrigger: {
          trigger: ".skills-heading",
          start: "top 85%",
        },
        opacity: 0,
        y: 30,
        duration: 0.7,
        ease: "power3.out",
      });

      gsap.from(".filter-tabs", {
        scrollTrigger: {
          trigger: ".filter-tabs",
          start: "top 85%",
        },
        opacity: 0,
        y: 20,
        duration: 0.5,
        ease: "power3.out",
      });

      gsap.from(".skill-item", {
        scrollTrigger: {
          trigger: ".skills-grid",
          start: "top 80%",
        },
        opacity: 0,
        scale: 0.85,
        duration: 0.4,
        stagger: 0.05,
        ease: "back.out(1.7)",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="section-padding relative"
      aria-labelledby="skills-heading-id"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="container-custom">
        <div className="skills-heading text-center mb-10">
          <p className="text-blue-400 text-xs font-bold tracking-widest uppercase mb-3">
            Tech Stack
          </p>
          <h2
            id="skills-heading-id"
            className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-4"
          >
            My Skills
          </h2>
          <p className="text-gray-400 text-base max-w-xl mx-auto">
            Technologies and tools I work with on a daily basis.
          </p>
        </div>

        {/* Filter buttons */}
        <div
          className="filter-tabs flex flex-wrap justify-center gap-2 mb-10"
          role="tablist"
          aria-label="Skill categories"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeCategory === cat}
              onClick={() => handleFilter(cat)}
              className={`px-5 py-2 rounded-full text-xs font-bold tracking-wide transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/25"
                  : "glass-card text-gray-400 hover:text-white hover:border-white/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <div
          ref={gridRef}
          className="skills-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3"
          role="tabpanel"
          aria-label={`${activeCategory} skills`}
        >
          {filtered.map((skill) => (
            <div
              key={skill.name}
              className="skill-item group glass-card rounded-xl p-4 flex flex-col items-center gap-2 card-hover cursor-default border border-white/[0.06] hover:border-blue-500/30"
              title={`${skill.name} — ${LEVEL_LABELS[skill.level]}`}
            >
              <span className="text-2xl" aria-hidden="true">
                {skill.emoji}
              </span>
              <span className="text-xs font-semibold text-gray-300 text-center group-hover:text-white transition-colors duration-200">
                {skill.name}
              </span>

              {/* Level indicator */}
              <div
                className="flex gap-0.5"
                aria-label={`Level: ${LEVEL_LABELS[skill.level]}`}
                role="img"
              >
                {[1, 2, 3, 4, 5].map((dot) => (
                  <span
                    key={dot}
                    className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 ${
                      dot <= skill.level
                        ? "bg-blue-500"
                        : "bg-white/10"
                    }`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Count */}
        <p className="text-center text-xs text-gray-600 mt-8">
          {filtered.length} skill{filtered.length !== 1 ? "s" : ""} shown
          {activeCategory !== "All" && ` in ${activeCategory}`}
        </p>
      </div>
    </section>
  );
}
