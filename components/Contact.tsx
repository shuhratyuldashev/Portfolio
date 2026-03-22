"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Github, 
  Linkedin, 
  Briefcase 
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const CONTACT_INFO = [
  {
    icon: Mail,
    label: "Email",
    value: "shuhratyuldoshev03@gmail.com",
    href: "mailto:shuhratyuldoshev03@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+998 90 821 28 74",
    href: "tel:+998908212874",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Tashkent, Uzbekistan",
    href: "#",
  },
];

const SOCIAL_LINKS = [
  {
    icon: Send,
    label: "Telegram",
    value: "@ysh2009uz",
    href: "https://t.me/YSH2009UZ",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/shuhratyuldashev",
    href: "https://github.com/shuhratyuldashev",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/shuhrat-yuldoshev-2b1198302/",
    href: "https://www.linkedin.com/in/shuhrat-yuldoshev-2b1198302/",
  },
  {
    icon: Briefcase,
    label: "HeadHunter",
    value: "Fullstack Developer",
    href: "https://tashkent.hh.uz/resume/905814e4ff0d0da5350039ed1f465634386164",
  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-heading", {
        scrollTrigger: { trigger: ".contact-heading", start: "top 85%" },
        opacity: 0,
        y: 30,
        duration: 0.7,
        ease: "power3.out",
        clearProps: "all",
      });

      gsap.from(".contact-info-card", {
        scrollTrigger: { trigger: ".contact-info-card", start: "top 85%" },
        opacity: 0,
        x: -40,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "all",
      });

      gsap.from(".social-link-card", {
        scrollTrigger: { trigger: ".social-links-container", start: "top 80%" },
        opacity: 0,
        x: 40,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "all",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-padding relative bg-white dark:bg-black"
      aria-labelledby="contact-heading-id"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-white/[0.06] to-transparent" />

      <div className="container-custom">
        <div className="contact-heading text-center mb-16">
          <p className="text-blue-400 dark:text-blue-300 text-xs font-bold tracking-widest uppercase mb-3">
            Get In Touch
          </p>
          <h2
            id="contact-heading-id"
            className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-4 text-slate-900 dark:text-white"
          >
            Contact Me
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-base max-w-xl mx-auto">
            I&apos;m currently open for new opportunities. Feel free to reach out through any of the platforms below.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          
          <div className="space-y-4">
            <div className="contact-info-card glass-card rounded-2xl p-6 bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/[0.06]">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-green-400 dot-pulse" />
                <span className="text-sm font-semibold text-green-400">
                  Available for Work
                </span>
              </div>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                I&apos;m actively looking for new opportunities. Whether it&apos;s a
                freelance project, internship, or full-time role — I&apos;d love to
                hear from you.
              </p>
            </div>

            {CONTACT_INFO.map((info) => (
              <a
                key={info.label}
                href={info.href}
                className="contact-info-card group glass-card rounded-xl p-4 bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/[0.06] hover:border-blue-500/25 flex items-center gap-4 transition-all duration-200 hover:-translate-y-0.5 block"
                aria-label={`${info.label}: ${info.value}`}
              >
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors duration-200 flex-shrink-0">
                  <info.icon className="w-4 h-4 text-blue-400 dark:text-blue-300" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">{info.label}</p>
                  <p className="text-sm font-medium text-slate-900 dark:text-white group-hover:text-blue-400 dark:group-hover:text-blue-300 transition-colors duration-200">
                    {info.value}
                  </p>
                </div>
              </a>
            ))}
          </div>

          <div className="social-links-container space-y-4">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link-card group glass-card rounded-xl p-4 bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/[0.06] hover:border-blue-500/25 flex items-center gap-4 transition-all duration-200 hover:-translate-y-0.5 block"
                aria-label={`Visit my ${link.label} profile`}
              >
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors duration-200 flex-shrink-0">
                  <link.icon className="w-4 h-4 text-blue-400 dark:text-blue-300" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">{link.label}</p>
                  <p className="text-sm font-medium text-slate-900 dark:text-white group-hover:text-blue-400 dark:group-hover:text-blue-300 transition-colors duration-200">
                    {link.value}
                  </p>
                </div>
              </a>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
}