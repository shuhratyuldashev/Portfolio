"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Monitor, Server, Layers, Pen } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    icon: Monitor,
    title: "Frontend Development",
    description:
      "Building responsive, high-performance UIs with React and Next.js. Pixel-perfect implementations from any design with smooth animations and great UX.",
    features: ["React / Next.js", "TypeScript", "TailwindCSS", "GSAP / Framer"],
    gradient: "from-blue-500/10 to-blue-600/5",
    border: "border-blue-500/20",
    iconBg: "bg-blue-500/15",
    iconColor: "text-blue-400",
  },
  {
    icon: Server,
    title: "Backend Development",
    description:
      "Scalable REST APIs and server-side logic with Node.js and Express. Secure authentication, database design, and cloud deployment.",
    features: ["Node.js / Express", "PostgreSQL", "REST APIs", "Auth & Security"],
    gradient: "from-blue-600/10 to-blue-700/5",
    border: "border-blue-600/20",
    iconBg: "bg-blue-600/15",
    iconColor: "text-blue-400",
  },
  {
    icon: Layers,
    title: "Fullstack Development",
    description:
      "End-to-end product development. From database schema to beautiful UI. Architecting and shipping complete products fast.",
    features: ["Next.js Full-stack", "Supabase", "Prisma / Drizzle", "Deployment"],
    gradient: "from-blue-500/10 to-blue-800/5",
    border: "border-blue-500/20",
    iconBg: "bg-blue-500/15",
    iconColor: "text-blue-400",
    featured: true,
  },
  {
    icon: Pen,
    title: "UI / UX Design",
    description:
      "Crafting clean, modern interfaces in Figma. Creating design systems, component libraries, and user-centered experiences.",
    features: ["Figma Design", "Design Systems", "Prototyping", "User Research"],
    gradient: "from-blue-400/10 to-blue-600/5",
    border: "border-blue-400/20",
    iconBg: "bg-blue-400/15",
    iconColor: "text-blue-300",
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".services-heading", {
        scrollTrigger: {
          trigger: ".services-heading",
          start: "top 85%",
        },
        opacity: 0,
        y: 30,
        duration: 0.7,
        ease: "power3.out",
      });

      gsap.from(".service-card", {
        scrollTrigger: {
          trigger: ".services-grid",
          start: "top 75%",
        },
        opacity: 0,
        y: 40,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="section-padding relative"
      aria-labelledby="services-heading-id"
    >
      {/* Subtle divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="container-custom">
        <div className="services-heading text-center mb-16">
          <p className="text-blue-400 text-xs font-bold tracking-widest uppercase mb-3">
            What I Do
          </p>
          <h2
            id="services-heading-id"
            className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-4"
          >
            My Services
          </h2>
          <p className="text-gray-400 text-base max-w-xl mx-auto">
            I offer a full range of web development services — from stunning
            frontends to powerful backends.
          </p>
        </div>

        <div
          className="services-grid grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5"
          role="list"
        >
          {SERVICES.map((service) => (
            <article
              key={service.title}
              className={`service-card group relative glass-card rounded-2xl p-6 border ${service.border} card-hover cursor-default ${
                service.featured
                  ? "ring-1 ring-blue-500/30 shadow-blue-500/10 shadow-lg"
                  : ""
              }`}
              role="listitem"
            >
              {service.featured && (
                <div className="absolute -top-2.5 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 text-white text-[10px] font-bold tracking-wider uppercase">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Background gradient on hover */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                aria-hidden="true"
              />

              <div className="relative z-10">
                {/* Icon */}
                <div
                  className={`w-11 h-11 rounded-xl ${service.iconBg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                >
                  <service.icon className={`w-5 h-5 ${service.iconColor}`} />
                </div>

                {/* Title */}
                <h3 className="text-base font-bold mb-2.5">{service.title}</h3>

                {/* Description */}
                <p className="text-gray-500 text-xs leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-1.5" aria-label={`${service.title} technologies`}>
                  {service.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2 text-xs text-gray-400"
                    >
                      <span className="w-1 h-1 rounded-full bg-blue-400 flex-shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
