"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

type ProjectCategory = "All" | "Frontend" | "Backend" | "Fullstack" | "Design";

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  category: Exclude<ProjectCategory, "All">;
  stack: string[];
  live?: string;
  github?: string;
  featured?: boolean;
}

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description:
      "A full-featured e-commerce app with cart, auth, payments, and admin dashboard built with Next.js and Supabase.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80",
    category: "Fullstack",
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind"],
    live: "#",
    github: "#",
    featured: true,
  },
  {
    id: 2,
    title: "Task Management App",
    description:
      "Kanban-style project management tool with real-time updates, team collaboration, and drag-and-drop.",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&q=80",
    category: "Fullstack",
    stack: ["React", "Node.js", "PostgreSQL", "Socket.io"],
    live: "#",
    github: "#",
  },
  {
    id: 3,
    title: "Developer Portfolio",
    description:
      "Modern animated portfolio website with GSAP animations, SEO optimization, and responsive design.",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=80",
    category: "Frontend",
    stack: ["Next.js", "TypeScript", "GSAP", "Tailwind"],
    live: "#",
    github: "#",
    featured: true,
  },
  {
    id: 4,
    title: "REST API Service",
    description:
      "RESTful API with JWT authentication, role-based access control, rate limiting, and full documentation.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80",
    category: "Backend",
    stack: ["Node.js", "Express", "PostgreSQL", "JWT"],
    github: "#",
  },
  {
    id: 5,
    title: "SaaS Dashboard UI",
    description:
      "Clean analytics dashboard design with charts, data tables, and a full component design system in Figma.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    category: "Design",
    stack: ["Figma", "Design System", "Prototyping"],
    live: "#",
  },
  {
    id: 6,
    title: "Weather App",
    description:
      "Real-time weather app with location detection, 7-day forecast, beautiful UI animations, and dark mode.",
    image: "https://images.unsplash.com/photo-1504608524841-42584120d693?w=600&q=80",
    category: "Frontend",
    stack: ["React", "TypeScript", "OpenWeather API", "Tailwind"],
    live: "#",
    github: "#",
  },
];

const CATEGORIES: ProjectCategory[] = [
  "All", "Frontend", "Backend", "Fullstack", "Design",
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const sectionRef = useRef<HTMLElement>(null);

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const handleFilter = (cat: ProjectCategory) => {
    setActiveCategory(cat);
    setTimeout(() => {
      gsap.from(".project-card", {
        opacity: 0,
        y: 20,
        duration: 0.4,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "all",
      });
    }, 10);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".projects-heading", {
        scrollTrigger: {
          trigger: ".projects-heading",
          start: "top 85%",
        },
        opacity: 0,
        y: 30,
        duration: 0.7,
        ease: "power3.out",
        clearProps: "all",
      });

      gsap.from(".project-card", {
        scrollTrigger: {
          trigger: ".projects-grid",
          start: "top 75%",
        },
        opacity: 0,
        y: 40,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "all",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="section-padding relative bg-white dark:bg-black"
      aria-labelledby="projects-heading-id"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-white/[0.06] to-transparent" />

      <div className="container-custom">
        <div className="projects-heading text-center mb-10">
          <p className="text-blue-400 dark:text-blue-300 text-xs font-bold tracking-widest uppercase mb-3">
            My Work
          </p>
          <h2
            id="projects-heading-id"
            className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-4 text-slate-900 dark:text-white"
          >
            Projects
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-base max-w-xl mx-auto">
            A selection of things I&apos;ve built. Each project is unique and
            solves a real problem.
          </p>
        </div>

        {/* Filter */}
        <div
          className="flex flex-wrap justify-center gap-2 mb-10"
          role="tablist"
          aria-label="Project categories"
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
                  : "bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div
          className="projects-grid grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          role="tabpanel"
        >
          {filtered.map((project) => (
            <article
              key={project.id}
              className="project-card group glass-card rounded-2xl overflow-hidden bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/[0.06] hover:border-blue-500/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/10"
            >
              {/* Image */}
              <div className="relative h-44 overflow-hidden bg-gray-900">
                <Image
                  src={project.image}
                  alt={`${project.title} project screenshot`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  loading="lazy"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                {/* Category badge */}
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm border border-white/10 text-white text-[10px] font-semibold">
                    {project.category}
                  </span>
                </div>

                {/* Featured badge */}
                {project.featured && (
                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-1 rounded-full bg-blue-500/80 backdrop-blur-sm text-white text-[10px] font-bold">
                      ⭐ Featured
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="text-base font-bold group-hover:text-blue-300 transition-colors duration-200 text-slate-900 dark:text-white">
                    {project.title}
                  </h3>
                  <ArrowUpRight className="w-4 h-4 text-gray-600 group-hover:text-blue-400 transition-colors duration-200 flex-shrink-0 mt-0.5" />
                </div>

                <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Stack */}
                <div className="flex flex-wrap gap-1.5 mb-4" aria-label="Technologies used">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/[0.07] text-gray-500 dark:text-gray-400 text-[10px] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-2">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary text-[11px] py-2 px-4 flex-1 justify-center"
                      aria-label={`View live demo of ${project.title}`}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Live Demo
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary text-[11px] py-2 px-4 flex-1 justify-center"
                      aria-label={`View GitHub repository of ${project.title}`}
                    >
                      <Github className="w-3.5 h-3.5" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
