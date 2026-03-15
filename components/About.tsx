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
    title: "Learned React & Next.js",
    desc: "Dove deep into React ecosystem, TypeScript, and modern frontend tooling. Built first real components.",
    color: "from-blue-400 to-blue-500",
  },
  {
    year: "2025",
    title: "Built First Projects",
    desc: "Developed complete fullstack applications. Started exploring Node.js, Express, and databases.",
    color: "from-blue-500 to-blue-700",
  },
  {
    year: "2025",
    title: "Backend & Databases",
    desc: "Deep-dived into PostgreSQL, Supabase, REST APIs. Built scalable backend services.",
    color: "from-blue-600 to-blue-800",
  },
  {
    year: "2026",
    title: "Real-World Products",
    desc: "Working on production-grade products. Focused on performance, scalability, and great UX.",
    color: "from-blue-500 to-blue-600",
  },
];

const TECH_STACK = [
  "React", "Next.js", "TypeScript", "Node.js",
  "PostgreSQL", "Tailwind CSS", "Supabase", "Figma",
];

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
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-padding relative"
      aria-labelledby="about-heading-id"
    >
      <div className="container-custom">
        {/* Section label */}
        <div className="about-heading text-center mb-16">
          <p className="text-blue-400 text-xs font-bold tracking-widest uppercase mb-3">
            About Me
          </p>
          <h2
            id="about-heading-id"
            className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight"
          >
            Who I Am
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Bio */}
          <div className="about-left space-y-6">
            <div className="glass-card rounded-2xl p-7">
              <div className="flex items-start gap-4 mb-5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                  <Coffee className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1">Shuhrat Yuldashev</h3>
                  <p className="text-gray-400 text-sm flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    Tashkent, Uzbekistan
                  </p>
                </div>
              </div>

              <p className="text-gray-400 leading-relaxed text-sm mb-4">
                I&apos;m a passionate Fullstack Developer who loves turning
                complex problems into elegant digital solutions. With a strong
                focus on both frontend aesthetics and backend efficiency, I
                build products that are as beautiful as they are functional.
              </p>
              <p className="text-gray-400 leading-relaxed text-sm">
                I specialize in the React / Next.js ecosystem for frontend and
                Node.js / PostgreSQL for backend. I care deeply about
                performance, developer experience, and shipping great products
                fast.
              </p>
            </div>

            {/* What I solve */}
            <div className="glass-card rounded-2xl p-7">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 rounded-lg bg-blue-500/15 flex items-center justify-center">
                  <Lightbulb className="w-4 h-4 text-blue-400" />
                </div>
                <h3 className="text-base font-bold">What Problems I Solve</h3>
              </div>
              <ul className="space-y-2.5">
                {[
                  "Building responsive, pixel-perfect UI from Figma designs",
                  "Creating fast, scalable REST APIs and backend systems",
                  "Integrating databases, auth, and third-party services",
                  "Optimizing performance and Core Web Vitals",
                  "Delivering full products from concept to deployment",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-gray-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech stack */}
            <div>
              <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-widest">
                Core Stack
              </h3>
              <div
                className="tech-stack-grid flex flex-wrap gap-2"
                role="list"
                aria-label="Technology stack"
              >
                {TECH_STACK.map((tech) => (
                  <span
                    key={tech}
                    role="listitem"
                    className="tech-badge px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Timeline */}
          <div className="timeline-wrapper">
            <h3 className="text-sm font-semibold text-gray-400 mb-6 uppercase tracking-widest">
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
                      className="text-xs font-bold text-blue-400 tracking-widest uppercase mb-1 block"
                    >
                      {item.year}
                    </time>
                    <h4 className="text-sm font-bold text-white mb-1">
                      {item.title}
                    </h4>
                    <p className="text-xs text-gray-500 leading-relaxed">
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
