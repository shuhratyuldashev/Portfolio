"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Layout, Server, Palette, Layers } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    title: "Frontend Development",
    description: "Building fast, responsive, and interactive user interfaces using React and Next.js. Focused on Core Web Vitals.",
    icon: Layout,
    keywords: ["React", "Next.js", "Tailwind", "GSAP"]
  },
  {
    title: "Backend & APIs",
    description: "Designing scalable server-side logic and robust APIs with Node.js. Expert in database management.",
    icon: Server,
    keywords: ["Node.js", "PostgreSQL", "Supabase", "Prisma"]
  },{
    title: "Full-Stack Development",
    description: "Building complete web applications from frontend to backend, ensuring seamless integration and optimal performance.",
    icon: Layers,
    keywords: ["React", "Next.js", "Node.js", "PostgreSQL", "Supabase", "Prisma"]
  },
  {
    title: "UI/UX Design",
    description: "Creating modern, user-centric designs in Figma and bringing them to life with pixel-perfect code.",
    icon: Palette,
    keywords: ["Figma", "Prototyping", "Design Systems"]
  }
];

export default function Services() {
  const scope = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    // This context ensures all animations are cleaned up on unmount
    const ctx = gsap.context(() => {
      
      // 1. Set initial state explicitly to avoid "stuck at 0 opacity"
      gsap.set(".service-card", { opacity: 0, y: 30 });

      // 2. Animate the Header
      gsap.from(".services-header", {
        scrollTrigger: {
          trigger: ".services-header",
          start: "top 90%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        y: 20,
        duration: 0.6,
      });

      // 3. Animate the Cards with a slight delay
      gsap.to(".service-card", {
        scrollTrigger: {
          trigger: ".services-grid",
          start: "top 85%", // Animation starts when grid is 85% from top of viewport
          toggleActions: "play none none none",
        },
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "all" // CRITICAL: Removes GSAP styles after animation so hover works
      });

    }, scope);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={scope} className="py-24 bg-white dark:bg-black relative">
      <div className="container-custom">
        
        <header className="services-header text-center mb-16">
          <h2 className="text-blue-500 text-xs font-bold tracking-[0.2em] uppercase mb-4">Expertise</h2>
          <h3 className="text-4xl font-black dark:text-white text-slate-900">Services I Provide</h3>
        </header>

        <div className="services-grid grid md:grid-cols-4 gap-6">
          {SERVICES.map((service, idx) => (
            <article 
              key={idx} 
              className="service-card group glass-card p-8 rounded-3xl border border-slate-200 dark:border-white/5 hover:border-blue-500/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                <service.icon className="w-6 h-6 text-blue-500 group-hover:text-white" />
              </div>

              <h4 className="text-xl font-bold mb-3 dark:text-white text-slate-900">{service.title}</h4>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-6">
                {service.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100 dark:border-white/5">
                {service.keywords.map(tag => (
                  <span key={tag} className="text-[10px] font-bold uppercase text-blue-500/60">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}